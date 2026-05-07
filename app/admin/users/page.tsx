import Link from "next/link";
import { Search } from "lucide-react";

import { getUsers } from "@/app/admin/users/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { DeleteUserButton } from "@/components/admin/users/delete-user-button";
import { UserRoleBadge, UserStatusBadge } from "@/components/admin/users/user-status-badge";
import { formatAdminDate } from "@/lib/format";

type AdminUsersPageProps = {
  searchParams?: Promise<{
    q?: string;
  }>;
};

export default async function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const users = await getUsers(query);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Access"
        title="Users"
        description="Manage authors, editors, and administrators from the same admin foundation used by the rest of the CMS."
        actions={[{ label: "New User", href: "/admin/users/new" }]}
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
                placeholder="Search by name or email"
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
          </form>
          <p className="text-sm text-slate-500">
            {users.length} {users.length === 1 ? "user" : "users"}
          </p>
        </div>

        {users.length === 0 ? (
          <div className="pt-6">
            <section className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">No users yet</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Create the first user to expand authoring, editing, and admin access inside Tuntubuntu.
              </p>
              <Link
                href="/admin/users/new"
                className="mt-5 inline-flex rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Create user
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
                  <th className="px-4 py-2">Role</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Created At</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="rounded-[24px] bg-slate-50 text-sm text-slate-700">
                    <td className="rounded-l-[24px] px-4 py-4">
                      <div className="flex items-center gap-3">
                        {user.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold uppercase text-slate-600">
                            {user.name.slice(0, 1)}
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-slate-950">{user.name}</p>
                          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">User</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">{user.email}</td>
                    <td className="px-4 py-4"><UserRoleBadge role={user.role} /></td>
                    <td className="px-4 py-4"><UserStatusBadge status={user.status} /></td>
                    <td className="px-4 py-4">{formatAdminDate(user.createdAt)}</td>
                    <td className="rounded-r-[24px] px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/admin/users/${user.id}/edit`}
                          className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                        >
                          Edit
                        </Link>
                        <DeleteUserButton userId={user.id} userName={user.name} />
                      </div>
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
