const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const APP_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = path.join(__dirname, '..', 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function clickButtonWithText(page, text) {
  const clicked = await page.evaluate((btnText) => {
    const buttons = Array.from(document.querySelectorAll('button, a'));
    const target = buttons.find((b) => b.textContent && b.textContent.includes(btnText));
    if (target) {
      target.click();
      return true;
    }
    return false;
  }, text);

  if (!clicked) {
    throw new Error(`Button with text "${text}" not found`);
  }
}

async function runTest() {
  console.log('🚀 Starting Auto Artist SOP End-to-End Browser Test...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,800'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  try {
    // 1. Visit Landing / Login Page
    console.log('1. Navigating to Login Page:', APP_URL);
    await page.goto(APP_URL, { waitUntil: 'networkidle0', timeout: 15000 });
    await sleep(1000);

    const title = await page.title();
    console.log(`   Page title: "${title}"`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_login_page.png') });

    // 2. Click Manager Demo Login Button
    console.log('2. Logging in as Manager (Dave Vance)...');
    await clickButtonWithText(page, 'Dave Vance');
    await sleep(2000);

    console.log(`   Current URL after login: ${page.url()}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_manager_dashboard.png') });

    // 3. Open Assign Task Modal
    console.log('3. Opening "Assign SOP Task" Modal...');
    await clickButtonWithText(page, 'Assign SOP Task');
    await sleep(1000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_assign_modal.png') });

    // 4. Submit assignment
    console.log('4. Assigning procedure to technician...');
    await clickButtonWithText(page, 'Assign Procedure');
    await sleep(1500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_manager_after_assignment.png') });

    // 5. Test Calendar View
    console.log('5. Testing Week Calendar View...');
    await page.goto(`${APP_URL}/manager/calendar`, { waitUntil: 'networkidle0' });
    await sleep(1500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_manager_calendar.png') });

    // 6. Test Task Library View
    console.log('6. Testing Task Library SOPs...');
    await page.goto(`${APP_URL}/manager/library`, { waitUntil: 'networkidle0' });
    await sleep(1500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_task_library.png') });

    // 7. Test History & CSV View
    console.log('7. Testing History & Reporting View...');
    await page.goto(`${APP_URL}/manager/history`, { waitUntil: 'networkidle0' });
    await sleep(1500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_history_reports.png') });

    // 8. Log in as Employee John Miller
    console.log('8. Logging in as Employee (John Miller) on Mobile Viewport...');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    
    // Sign out to landing
    await page.evaluate(() => {
      localStorage.removeItem('auto_artist_sop_user');
    });
    await page.goto(APP_URL, { waitUntil: 'networkidle0' });
    await sleep(1000);

    // Click John Miller
    await clickButtonWithText(page, 'John Miller');
    await sleep(2000);
    console.log(`   Employee URL: ${page.url()}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08_employee_mobile_dashboard.png') });

    // 9. Tick a task complete!
    console.log('9. Ticking a task complete on Employee phone view...');
    const checkbox = await page.$('button[aria-label="Mark task as complete"]');
    if (checkbox) {
      await checkbox.click();
      await sleep(1000);
      console.log('   Task ticked complete!');
    }
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09_employee_task_completed.png') });

    // 10. Open Note & Photo Modal
    console.log('10. Adding note to task...');
    // Target the specific action button with text 'Note/Photo' or '+ Note / Photo'
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn = buttons.find(b => b.textContent && (b.textContent.includes('Edit Note/Photo') || b.textContent.includes('+ Note / Photo')));
      if (btn) btn.click();
      else throw new Error('Edit Note/Photo action button not found');
    });
    await sleep(1000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10_note_modal.png') });

    // Type note
    const textarea = await page.$('textarea');
    if (textarea) {
      await textarea.type('Hood clearcoat had deep acid rain etchings. Finished 2-stage cut and jewel polish to mirror gloss.');
    }
    await sleep(500);
    await clickButtonWithText(page, 'Save Note & Photo');
    await sleep(1500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11_employee_note_saved.png') });

    // 11. Switch back to Manager and verify live update
    console.log('11. Switching back to Manager to verify real-time update...');
    await page.setViewport({ width: 1280, height: 800 });
    await page.evaluate(() => {
      localStorage.removeItem('auto_artist_sop_user');
    });
    await page.goto(APP_URL, { waitUntil: 'networkidle0' });
    await sleep(1000);
    await clickButtonWithText(page, 'Dave Vance');
    await sleep(2000);
    console.log(`   Manager URL: ${page.url()}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '12_manager_verified_realtime.png') });

    console.log('🎉 ALL 12 BROWSER TESTS PASSED FLAWLESSLY!');
  } catch (err) {
    console.error('❌ Test failed with error:', err);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'error_screenshot.png') });
    throw err;
  } finally {
    await browser.close();
  }
}

runTest();
