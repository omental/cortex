import { ContactSubmissionStatus } from "@prisma/client";
import Link from "next/link";
import { Search } from "lucide-react";

import { getContactSubmissions, updateContactSubmissionStatusAction } from "@/app/admin/contact-submissions/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { formatAdminDateTime } from "@/lib/format";

type AdminContactSubmissionsPageProps = {
  searchParams?: Promise<{
    q?: string;
  }>;
};

function formatStatusLabel(status: ContactSubmissionStatus) {
  switch (status) {
    case ContactSubmissionStatus.REVIEWED:
      return "Reviewed";
    case ContactSubmissionStatus.REPLIED:
      return "Replied";
    case ContactSubmissionStatus.ARCHIVED:
      return "Archived";
    default:
      return "New";
  }
}

function getStatusBadgeClasses(status: ContactSubmissionStatus) {
  switch (status) {
    case ContactSubmissionStatus.REVIEWED:
      return "border-amber-200 bg-amber-50 text-amber-700";
    case ContactSubmissionStatus.REPLIED:
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case ContactSubmissionStatus.ARCHIVED:
      return "border-slate-200 bg-slate-100 text-slate-600";
    default:
      return "border-sky-200 bg-sky-50 text-sky-700";
  }
}

export default async function AdminContactSubmissionsPage({
  searchParams,
}: AdminContactSubmissionsPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const submissions = await getContactSubmissions(query);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Inbox"
        title="Contact Submissions"
        description="Review website inquiries, track response status, and keep the admin team aligned on new project conversations."
      />

      <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <form className="w-full max-w-md">
            <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search by name, email, company, or message"
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
          </form>
          <p className="text-sm text-slate-500">
            {submissions.length} {submissions.length === 1 ? "submission" : "submissions"}
          </p>
        </div>

        {submissions.length === 0 ? (
          <div className="pt-6">
            <section className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">No contact submissions yet</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                New inquiries from the public contact page will appear here after visitors submit the form.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Open contact page
              </Link>
            </section>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Service</th>
                  <th className="px-4 py-2">Budget</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Created</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission) => (
                  <tr key={submission.id} className="rounded-[24px] bg-slate-50 text-sm text-slate-700 align-top">
                    <td className="rounded-l-[24px] px-4 py-4">
                      <div>
                        <p className="font-medium text-slate-950">{submission.name}</p>
                        <details className="mt-3 rounded-[20px] border border-slate-200 bg-white p-3">
                          <summary className="cursor-pointer list-none text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Details
                          </summary>
                          <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Company</p>
                              <p>{submission.company || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Message</p>
                              <p className="whitespace-pre-wrap">{submission.message}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Source</p>
                              <p>{submission.source}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">IP Address</p>
                              <p>{submission.ipAddress || "Not captured"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">User Agent</p>
                              <p className="break-words">{submission.userAgent || "Not captured"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Submission ID</p>
                              <p className="font-mono text-xs text-slate-500">{submission.id}</p>
                            </div>
                          </div>
                        </details>
                      </div>
                    </td>
                    <td className="px-4 py-4">{submission.email}</td>
                    <td className="px-4 py-4">{submission.serviceInterest || "General"}</td>
                    <td className="px-4 py-4">{submission.budget || "Not provided"}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${getStatusBadgeClasses(
                          submission.status,
                        )}`}
                      >
                        {formatStatusLabel(submission.status)}
                      </span>
                    </td>
                    <td className="px-4 py-4">{formatAdminDateTime(submission.createdAt)}</td>
                    <td className="rounded-r-[24px] px-4 py-4">
                      <form action={updateContactSubmissionStatusAction} className="flex flex-col gap-2 sm:min-w-[180px]">
                        <input type="hidden" name="id" value={submission.id} />
                        <select
                          name="status"
                          defaultValue={submission.status}
                          className="rounded-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400"
                        >
                          {Object.values(ContactSubmissionStatus).map((status) => (
                            <option key={status} value={status}>
                              {formatStatusLabel(status)}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="inline-flex justify-center rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                        >
                          Update
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
