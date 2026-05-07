import { UserRole, UserStatus } from "@prisma/client";

import { UserForm } from "@/components/admin/users/user-form";

export default function AdminNewUserPage() {
  return (
    <UserForm
      mode="new"
      title="New user"
      description="Create a new admin, editor, or author account with a securely hashed password."
      values={{
        id: undefined,
        name: "",
        email: "",
        role: UserRole.AUTHOR,
        status: UserStatus.ACTIVE,
        avatar: null,
      }}
    />
  );
}
