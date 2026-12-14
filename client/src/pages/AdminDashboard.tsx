import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, ShieldCheck, UserRound, X } from "lucide-react";
import { listAdminUsers, updateUserApproval } from "../service/auth.service";

export function AdminDashboardPage() {
  const queryClient = useQueryClient();
  const usersQuery = useQuery({
    queryKey: ["admin", "users"],
    queryFn: listAdminUsers,
  });
  const approvalMutation = useMutation({
    mutationFn: ({
      userId,
      isApproved,
    }: {
      userId: string;
      isApproved: boolean;
    }) => updateUserApproval(userId, isApproved),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
  });
  const users = usersQuery.data?.users ?? [];
  const pendingCount = users.filter((user) => !user.isApproved).length;

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:pt-12">
      <header className="rounded-[2rem] bg-ink px-7 py-9 text-white sm:px-10 sm:py-12">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/75">
          <ShieldCheck size={15} className="text-sun" />
          Administrator workspace
        </p>
        <h1 className="mt-5 text-4xl font-bold sm:text-5xl">User approvals</h1>
        <p className="mt-4 max-w-xl leading-7 text-white/65">
          Review registered accounts and control access to the student
          dashboard.
        </p>
      </header>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <article className="rounded-3xl border border-ink/5 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink/55">Registered users</p>
            <UserRound size={19} className="text-teal" />
          </div>
          <p className="mt-4 text-3xl font-bold">
            {usersQuery.isPending ? "—" : users.length}
          </p>
        </article>
        <article className="rounded-3xl border border-ink/5 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink/55">Awaiting approval</p>
            <X size={19} className="text-amber-700" />
          </div>
          <p className="mt-4 text-3xl font-bold">
            {usersQuery.isPending ? "—" : pendingCount}
          </p>
        </article>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/5 px-5 py-5 sm:px-7">
          <div>
            <h2 className="text-xl font-bold">All accounts</h2>
            <p className="mt-1 text-sm text-ink/50">
              Approval changes take effect when the student next verifies their
              session.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void usersQuery.refetch()}
            disabled={usersQuery.isFetching}
            className="rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold transition hover:border-teal disabled:opacity-50"
          >
            {usersQuery.isFetching ? "Refreshing…" : "Refresh"}
          </button>
        </div>

        {usersQuery.isPending ? (
          <p role="status" className="px-6 py-10 text-center text-ink/55">
            Loading accounts…
          </p>
        ) : usersQuery.isError ? (
          <div className="px-6 py-10 text-center">
            <p role="alert" className="text-sm text-red-700">
              Could not load accounts.
            </p>
            <button
              type="button"
              onClick={() => void usersQuery.refetch()}
              className="mt-3 font-semibold text-teal hover:text-ink"
            >
              Try again
            </button>
          </div>
        ) : users.length === 0 ? (
          <p className="px-6 py-10 text-center text-ink/55">
            No accounts have registered yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-paper/70 text-xs uppercase tracking-wider text-ink/50">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    User
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Role
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Approval
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-right font-semibold"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4">
                      <p className="font-semibold">{user.username}</p>
                      <p className="mt-0.5 text-sm text-ink/50">{user.email}</p>
                    </td>
                    <td className="px-6 py-4 capitalize text-ink/65">
                      {user.role}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          user.isApproved
                            ? "bg-teal/10 text-teal"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {user.isApproved ? (
                          <Check size={13} />
                        ) : (
                          <X size={13} />
                        )}
                        {user.isApproved ? "Approved" : "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        disabled={
                          approvalMutation.isPending || user.role === "admin"
                        }
                        onClick={() =>
                          approvalMutation.mutate({
                            userId: user.id,
                            isApproved: !user.isApproved,
                          })
                        }
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-50 ${
                          user.isApproved
                            ? "border border-ink/10 text-ink hover:border-red-300 hover:text-red-700"
                            : "bg-teal text-white hover:bg-ink"
                        }`}
                      >
                        {user.isApproved ? "Revoke approval" : "Approve"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
