"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Search,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Building2,
  MapPin,
  RefreshCw,
  ExternalLink,
  MessageCircle,
  Eye,
  X,
  ShieldAlert,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface EnquiryItem {
  id: string;
  enquiry_number: string;
  full_name: string;
  phone: string;
  email: string;
  company_name: string;
  delivery_city: string;
  state: string;
  pin_code?: string;
  message?: string;
  status: "new" | "contacted" | "quoted" | "closed";
  source_page?: string;
  created_at: string;
  products?: { product_name: string; quantity: number; unit: string }[];
}

export default function AdminDashboardPage() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiveDb, setIsLiveDb] = useState(false);

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Selected Detail Modal
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const fetchEnquiries = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/enquiries");
      const data = await res.json();
      if (data.enquiries) {
        setEnquiries(data.enquiries);
        setIsLiveDb(Boolean(data.isLiveDb));
      }
    } catch (err) {
      console.error("Failed to load enquiries:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setIsUpdatingStatus(true);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((e) =>
            e.id === id ? { ...e, status: newStatus as EnquiryItem["status"] } : e
          )
        );
        if (selectedEnquiry && selectedEnquiry.id === id) {
          setSelectedEnquiry({
            ...selectedEnquiry,
            status: newStatus as EnquiryItem["status"],
          });
        }
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Filtered List
  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === "all" || e.status === statusFilter;
    const matchesCity =
      cityFilter === "all" ||
      e.delivery_city.toLowerCase() === cityFilter.toLowerCase();
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      e.full_name.toLowerCase().includes(query) ||
      e.phone.includes(query) ||
      e.company_name.toLowerCase().includes(query) ||
      e.enquiry_number.toLowerCase().includes(query);

    return matchesStatus && matchesCity && matchesSearch;
  });

  // Unique Cities in current data
  const uniqueCities = Array.from(
    new Set(enquiries.map((e) => e.delivery_city))
  ).filter(Boolean);

  // Statistics
  const totalCount = enquiries.length;
  const newCount = enquiries.filter((e) => e.status === "new").length;
  const contactedCount = enquiries.filter((e) => e.status === "contacted").length;
  const quotedCount = enquiries.filter((e) => e.status === "quoted").length;
  const closedCount = enquiries.filter((e) => e.status === "closed").length;

  // CSV Export
  const exportToCSV = () => {
    const headers = [
      "Enquiry Number",
      "Date",
      "Status",
      "Full Name",
      "Company",
      "Phone",
      "Email",
      "City",
      "State",
      "Products",
      "Notes",
    ];

    const rows = filteredEnquiries.map((e) => [
      `"${e.enquiry_number}"`,
      `"${new Date(e.created_at).toLocaleDateString("en-IN")}"`,
      `"${e.status.toUpperCase()}"`,
      `"${e.full_name}"`,
      `"${e.company_name}"`,
      `"${e.phone}"`,
      `"${e.email}"`,
      `"${e.delivery_city}"`,
      `"${e.state}"`,
      `"${(e.products || [])
        .map((p) => `${p.product_name} (${p.quantity} ${p.unit})`)
        .join("; ")}"`,
      `"${(e.message || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `indkare-rfqs-export-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header */}
        <div className="bg-navy-950 text-white p-6 sm:p-8 rounded-2xl border-b-4 border-yellow-brand shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded bg-yellow-brand text-navy-950 font-black text-xs uppercase">
                Internal Portal
              </span>
              <span className="text-xs text-slate-400">
                {isLiveDb ? "🟢 Live Supabase Database" : "🟡 Demo Requisition Store"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading">
              B2B Enquiry &amp; Quotation Management
            </h1>
            <p className="text-xs text-slate-300">
              Manage tender requisitions, contractor details, and quotation dispatch statuses.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={fetchEnquiries}
              className="p-2.5 rounded-lg bg-navy-850 hover:bg-navy-800 text-slate-300 border border-navy-700 transition-colors flex items-center space-x-1.5 text-xs font-semibold"
              title="Refresh Enquiries"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={exportToCSV}
              className="px-4 py-2.5 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-bold text-xs tracking-wide shadow-md transition-all flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Enquiries
            </p>
            <p className="text-2xl font-black text-navy-900 font-heading">
              {totalCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center">
              <span className="w-2 h-2 rounded-full bg-blue-600 mr-1.5 animate-pulse" />
              New Requisitions
            </p>
            <p className="text-2xl font-black text-blue-700 font-heading">
              {newCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
            <p className="text-xs font-bold text-amber-600 uppercase tracking-wider">
              Contacted
            </p>
            <p className="text-2xl font-black text-amber-700 font-heading">
              {contactedCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1">
            <p className="text-xs font-bold text-purple-600 uppercase tracking-wider">
              Quoted / BOQ Sent
            </p>
            <p className="text-2xl font-black text-purple-700 font-heading">
              {quotedCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-1 col-span-2 lg:col-span-1">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
              Closed / Dispatched
            </p>
            <p className="text-2xl font-black text-emerald-700 font-heading">
              {closedCount}
            </p>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by Contractor, Phone, No..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-navy-900 focus:outline-none focus:border-yellow-brand"
            />
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            {/* Status Filter */}
            <div className="flex-1 md:flex-none">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-navy-900 focus:outline-none focus:border-yellow-brand"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="quoted">Quoted</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            {/* City Filter */}
            <div className="flex-1 md:flex-none">
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-navy-900 focus:outline-none focus:border-yellow-brand"
              >
                <option value="all">All Delivery Cities</option>
                {uniqueCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Enquiries Data Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-navy-950 text-white border-b border-navy-800">
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Enquiry ID</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Date</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Contractor / Company</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Contact</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">City</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Items Qty</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Status</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400">
                      No matching quotation enquiries found.
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((enq) => {
                    const statusBadgeColors = {
                      new: "bg-blue-100 text-blue-800 border-blue-200",
                      contacted: "bg-amber-100 text-amber-800 border-amber-200",
                      quoted: "bg-purple-100 text-purple-800 border-purple-200",
                      closed: "bg-emerald-100 text-emerald-800 border-emerald-200",
                    }[enq.status];

                    return (
                      <tr
                        key={enq.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-bold font-mono text-navy-900">
                          {enq.enquiry_number}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                          {new Date(enq.created_at).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-navy-900">{enq.company_name}</p>
                          <p className="text-[11px] text-slate-500">{enq.full_name}</p>
                        </td>
                        <td className="py-3.5 px-4 space-y-0.5">
                          <a
                            href={`tel:${enq.phone}`}
                            className="font-bold text-navy-900 hover:text-safetyOrange-brand block"
                          >
                            +91 {enq.phone}
                          </a>
                          <span className="text-[11px] text-slate-500 block truncate max-w-[150px]">
                            {enq.email}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700">
                          {enq.delivery_city}, {enq.state}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-navy-900">
                            {enq.products?.length || 1} product(s)
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border uppercase ${statusBadgeColors}`}
                          >
                            {enq.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(enq)}
                            className="px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-yellow-brand font-bold text-xs inline-flex items-center space-x-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Inspect</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enquiry Detail Inspection Modal */}
        {selectedEnquiry && (
          <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
              <div className="p-6 bg-navy-950 text-white flex justify-between items-center rounded-t-2xl border-b-2 border-yellow-brand">
                <div>
                  <span className="text-xs font-bold text-yellow-brand font-mono">
                    {selectedEnquiry.enquiry_number}
                  </span>
                  <h3 className="text-lg font-black font-heading">
                    {selectedEnquiry.company_name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 flex-1 text-xs sm:text-sm text-slate-700">
                {/* Status Switcher */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-500 block">
                      Current Lead Status:
                    </span>
                    <span className="font-bold text-navy-900 uppercase">
                      {selectedEnquiry.status}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-600">Update Status:</span>
                    <select
                      value={selectedEnquiry.status}
                      disabled={isUpdatingStatus}
                      onChange={(e) =>
                        handleUpdateStatus(selectedEnquiry.id, e.target.value)
                      }
                      className="px-3 py-1.5 rounded-lg border border-slate-300 font-bold text-navy-900 bg-white focus:outline-none focus:border-yellow-brand text-xs"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="quoted">Quoted / Sent BOQ</option>
                      <option value="closed">Closed / Dispatched</option>
                    </select>
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong className="block text-slate-500 text-xs">Contractor Contact:</strong>
                    <p className="font-bold text-navy-900">{selectedEnquiry.full_name}</p>
                    <a
                      href={`tel:${selectedEnquiry.phone}`}
                      className="text-navy-900 hover:text-safetyOrange-brand font-semibold block"
                    >
                      +91 {selectedEnquiry.phone}
                    </a>
                    <p className="text-slate-600">{selectedEnquiry.email}</p>
                  </div>

                  <div>
                    <strong className="block text-slate-500 text-xs">Destination Project Site:</strong>
                    <p className="font-bold text-navy-900">
                      {selectedEnquiry.delivery_city}, {selectedEnquiry.state}
                    </p>
                    <p className="text-slate-600">
                      PIN Code: {selectedEnquiry.pin_code || "Not Specified"}
                    </p>
                    <p className="text-slate-500 text-xs">
                      Lead Source: {selectedEnquiry.source_page || "Web Requisition"}
                    </p>
                  </div>
                </div>

                {/* Products Required */}
                <div className="space-y-2">
                  <strong className="block text-navy-900 font-bold uppercase text-xs">
                    Requisitioned Products List:
                  </strong>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200">
                    {selectedEnquiry.products && selectedEnquiry.products.length > 0 ? (
                      selectedEnquiry.products.map((p, idx) => (
                        <div
                          key={idx}
                          className="py-2 first:pt-0 last:pb-0 flex justify-between items-center"
                        >
                          <span className="font-bold text-navy-900">
                            {p.product_name}
                          </span>
                          <span className="font-mono font-bold text-safetyOrange-brand">
                            {p.quantity} {p.unit}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-500">Standard Project Safety Package</p>
                    )}
                  </div>
                </div>

                {/* Project Message */}
                {selectedEnquiry.message && (
                  <div className="space-y-1">
                    <strong className="block text-slate-500 text-xs">Contractor Notes:</strong>
                    <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {selectedEnquiry.message}
                    </p>
                  </div>
                )}

                {/* Direct Action Links */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/91${selectedEnquiry.phone}?text=${encodeURIComponent(
                      `Hello ${selectedEnquiry.full_name}, this is from Indkare Road & Railway Safety regarding your quotation enquiry ${selectedEnquiry.enquiry_number}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Contractor</span>
                  </a>

                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-navy-900 hover:bg-navy-800 text-yellow-brand font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Contractor</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
