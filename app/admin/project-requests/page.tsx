import { ProjectRequestStatus } from "@prisma/client";
import Link from "next/link";
import { Search } from "lucide-react";

import { getProjectRequests, updateProjectRequestStatusAction } from "@/app/admin/project-requests/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { formatAdminDateTime } from "@/lib/format";

type AdminProjectRequestsPageProps = {
  searchParams?: Promise<{
    q?: string;
  }>;
};

function formatStatusLabel(status: ProjectRequestStatus) {
  switch (status) {
    case ProjectRequestStatus.REVIEWED:
      return "Reviewed";
    case ProjectRequestStatus.CONTACTED:
      return "Contacted";
    case ProjectRequestStatus.ARCHIVED:
      return "Archived";
    default:
      return "New";
  }
}

function getStatusBadgeClasses(status: ProjectRequestStatus) {
  switch (status) {
    case ProjectRequestStatus.REVIEWED:
      return "border-amber-200 bg-amber-50 text-amber-700";
    case ProjectRequestStatus.CONTACTED:
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case ProjectRequestStatus.ARCHIVED:
      return "border-slate-200 bg-slate-100 text-slate-600";
    default:
      return "border-sky-200 bg-sky-50 text-sky-700";
  }
}

export default async function AdminProjectRequestsPage({
  searchParams,
}: AdminProjectRequestsPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const requests = await getProjectRequests(query);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Pipeline"
        title="Project Requests"
        description="Review detailed project intake submissions, track response status, and keep serious opportunities organized for follow-up."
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
                placeholder="Search by name, email, project title, or type"
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
          </form>
          <p className="text-sm text-slate-500">
            {requests.length} {requests.length === 1 ? "request" : "requests"}
          </p>
        </div>

        {requests.length === 0 ? (
          <div className="pt-6">
            <section className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">No project requests yet</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Detailed intake requests from the public start project page will appear here after visitors submit the form.
              </p>
              <Link
                href="/start-a-project"
                className="mt-5 inline-flex rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Open start project page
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
                  <th className="px-4 py-2">Project Type</th>
                  <th className="px-4 py-2">Budget</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Created</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.id} className="rounded-[24px] bg-slate-50 text-sm text-slate-700 align-top">
                    <td className="rounded-l-[24px] px-4 py-4">
                      <div>
                        <p className="font-medium text-slate-950">{request.fullName}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">{request.projectTitle}</p>
                        <details className="mt-3 rounded-[20px] border border-slate-200 bg-white p-3">
                          <summary className="cursor-pointer list-none text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Details
                          </summary>
                          <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Company</p>
                              <p>{request.company || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Project Description</p>
                              <p className="whitespace-pre-wrap">{request.projectDescription}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Main Goal</p>
                              <p className="whitespace-pre-wrap">{request.mainGoal}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Features Needed</p>
                              <p className="whitespace-pre-wrap">{request.featuresNeeded || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Current Challenges</p>
                              <p className="whitespace-pre-wrap">{request.currentChallenges || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Existing URL</p>
                              <p className="break-all">{request.existingUrl || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Preferred Tech Stack</p>
                              <p>{request.preferredTechStack || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Referral Source</p>
                              <p>{request.referralSource || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Source</p>
                              <p>{request.source}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">IP Address</p>
                              <p>{request.ipAddress || "Not captured"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">User Agent</p>
                              <p className="break-words">{request.userAgent || "Not captured"}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Request ID</p>
                              <p className="font-mono text-xs text-slate-500">{request.id}</p>
                            </div>
                          </div>
                        </details>
                      </div>
                    </td>
                    <td className="px-4 py-4">{request.email}</td>
                    <td className="px-4 py-4">{request.projectType}</td>
                    <td className="px-4 py-4">{request.budgetRange}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${getStatusBadgeClasses(
                          request.status,
                        )}`}
                      >
                        {formatStatusLabel(request.status)}
                      </span>
                    </td>
                    <td className="px-4 py-4">{formatAdminDateTime(request.createdAt)}</td>
                    <td className="rounded-r-[24px] px-4 py-4">
                      <form action={updateProjectRequestStatusAction} className="flex flex-col gap-2 sm:min-w-[180px]">
                        <input type="hidden" name="id" value={request.id} />
                        <select
                          name="status"
                          defaultValue={request.status}
                          className="rounded-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400"
                        >
                          {Object.values(ProjectRequestStatus).map((status) => (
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
