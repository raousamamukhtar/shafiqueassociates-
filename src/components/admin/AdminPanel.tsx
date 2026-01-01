"use client";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import SubmissionCard from "./SubmissionCard";
import ReplyModal from "./ReplyModal";
import { Mail, Inbox, CheckCircle, Archive, RefreshCw } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import heroImage from "../../../public/g7.jpg";

interface Submission {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  submittedAt: string;
  readAt?: string;
  replies?: Array<{
    message: string;
    sentAt: string;
    sentBy: string;
  }>;
}

export default function AdminPanel() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [showReplyModal, setShowReplyModal] = useState(false);

  useEffect(() => {
    fetchSubmissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `/api/admin/submissions?status=${filter}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      if (data.success) {
        setSubmissions(data.data || []);
      } else {
        throw new Error(data.error || "Failed to fetch submissions");
      }
    } catch (error) {
      console.error("Error fetching submissions:", error);
      toast.error("Failed to load submissions");
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch("/api/admin/update-status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        toast.success("Status updated successfully");
        fetchSubmissions();
      } else {
        toast.error(data.error || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  const handleReply = (submission: Submission) => {
    setSelectedSubmission(submission);
    setShowReplyModal(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch("/api/admin/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        toast.success("Submission deleted successfully");
        fetchSubmissions();
      } else {
        toast.error(data.error || "Failed to delete submission");
      }
    } catch (error) {
      console.error("Error deleting submission:", error);
      toast.error("Failed to delete submission");
    }
  };

  const getStatusCounts = () => {
    const counts = {
      all: submissions.length,
      new: 0,
      read: 0,
      replied: 0,
      archived: 0,
    };

    submissions.forEach((sub) => {
      counts[sub.status as keyof typeof counts]++;
    });

    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <>
      {/* Hero Header Section */}
      <div className="h-full">
        <div className="relative h-full overflow-hidden pt-10">
          <Image
            alt="admin"
            src={heroImage}
            className="fixed inset-0 -z-10 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 bg-black/70 bg-blend-multiply"
          />
          <div className="mx-auto max-w-2xl px-4 md:px-6 xl:px-8">
            <div className="text-center py-16">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-4xl font-bold tracking-tight text-white sm:text-7xl"
              >
                Admin Panel
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-6 text-lg text-stone-300"
              >
                Manage contact form submissions and track communication
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Panel Content */}
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-7xl mx-auto">

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div
            onClick={() => setFilter("all")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "all" ? "ring-2 ring-blue-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">All Submissions</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">
                  {statusCounts.all}
                </p>
              </div>
              <RefreshCw className="text-blue-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("new")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "new" ? "ring-2 ring-yellow-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">New</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">
                  {statusCounts.new}
                </p>
              </div>
              <Mail className="text-yellow-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("read")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "read" ? "ring-2 ring-blue-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Read</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {statusCounts.read}
                </p>
              </div>
              <Inbox className="text-blue-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("replied")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "replied" ? "ring-2 ring-green-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Replied</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {statusCounts.replied}
                </p>
              </div>
              <CheckCircle className="text-green-500" size={32} />
            </div>
          </div>

          <div
            onClick={() => setFilter("archived")}
            className={`bg-white rounded-lg shadow p-6 cursor-pointer transition hover:shadow-lg ${
              filter === "archived" ? "ring-2 ring-gray-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Archived</p>
                <p className="text-3xl font-bold text-gray-600 mt-2">
                  {statusCounts.archived}
                </p>
              </div>
              <Archive className="text-gray-500" size={32} />
            </div>
          </div>
        </div>

        {/* Submissions List */}
        {loading ? (
          <div className="text-center py-12">
            <RefreshCw className="animate-spin mx-auto text-blue-500" size={48} />
            <p className="text-gray-600 mt-4">Loading submissions...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Inbox className="mx-auto text-gray-400" size={64} />
            <p className="text-gray-600 text-xl mt-4">No submissions found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <SubmissionCard
                key={submission._id}
                submission={submission}
                onStatusChange={updateStatus}
                onReply={handleReply}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
        </div>
      </div>

      {/* Reply Modal */}
      {showReplyModal && selectedSubmission && (
        <ReplyModal
          submission={selectedSubmission}
          onClose={() => {
            setShowReplyModal(false);
            setSelectedSubmission(null);
          }}
          onSent={() => {
            fetchSubmissions();
          }}
        />
      )}
    </>
  );
}
