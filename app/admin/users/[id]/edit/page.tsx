import { notFound } from "next/navigation";

import { getUserById } from "@/app/admin/users/actions";
import { UserForm } from "@/components/admin/users/user-form";

type AdminEditUserPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminEditUserPage({ params }: AdminEditUserPageProps) {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    notFound();
  }

  return (
    <UserForm
      mode="edit"
      title={user.name}
      description="Update account details, role, status, avatar, or rotate the password without exposing the stored hash."
      values={{
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        avatar: user.avatar,
      }}
    />
  );
}
