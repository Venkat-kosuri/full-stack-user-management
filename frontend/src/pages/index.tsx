import { useEffect, useMemo, useState } from 'react';
import type { CreateUserInput, User } from '@lib/api';
import { createUser, deleteUser, fetchUsers, updateUser } from '@lib/api';
import dynamic from 'next/dynamic';

/**
 * HomePage orchestrates the CRUD experience: it fetches the user list,
 * wires the form for creates/updates, and renders the management table.
 */
const UserForm = dynamic(() => import('@components/UserForm'), { ssr: false });

export default function HomePage() {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [editingUser, setEditingUser] = useState<User | null>(null);
	const [refreshFlag, setRefreshFlag] = useState(0);

	// Fetch users on initial mount and whenever a CRUD action completes.
	useEffect(() => {
		let cancelled = false;
		(async () => {
			setLoading(true);
			setError(null);
			try {
				const data = await fetchUsers();
				if (!cancelled) setUsers(data);
			} catch (err: any) {
				if (!cancelled) setError(err?.message ?? 'Failed to load users');
			} finally {
				if (!cancelled) setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [refreshFlag]);

	const title = useMemo(() => (editingUser ? 'Edit user' : 'Add new user'), [editingUser]);

	async function handleCreate(input: CreateUserInput) {
		await createUser(input);
		setRefreshFlag((f) => f + 1);
	}

	async function handleUpdate(input: CreateUserInput) {
		if (!editingUser) return;
		await updateUser(editingUser.id, input);
		setEditingUser(null);
		setRefreshFlag((f) => f + 1);
	}

	async function handleDelete(id: number) {
		if (!confirm('Are you sure you want to delete this user?')) return;
		await deleteUser(id);
		setRefreshFlag((f) => f + 1);
	}

	return (
		<main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
			<div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
				<header className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-card backdrop-blur">
					<p className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-300">
						<span className="h-1 w-6 rounded-full bg-emerald-400" />
						TATA HITACHI
					</p>
					<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Manage your team effortlessly</h1>
					<p className="text-base text-slate-300 sm:text-lg">
						Full CRUD backed by Express with an in-memory data store. Frontend on port 3000 • Backend on
						port 5000.
					</p>
				</header>

				<section className="grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,3fr)]">
					<div className="rounded-3xl bg-white p-6 text-slate-900 shadow-card ring-1 ring-slate-200/80">
						<div className="flex items-center justify-between gap-4">
							<div>
								<h2 className="text-xl font-semibold tracking-tight">{title}</h2>
								<p className="text-sm text-slate-500">Use the form to create or update a user profile.</p>
							</div>
							{editingUser ? (
								<button
									className="text-sm font-medium text-slate-500 underline-offset-4 hover:text-slate-700 hover:underline"
									type="button"
									onClick={() => setEditingUser(null)}
								>
									Clear edit
								</button>
							) : null}
						</div>
						<div className="mt-6">
							<UserForm
								initialUser={editingUser}
								onSubmit={editingUser ? handleUpdate : handleCreate}
								onCancel={editingUser ? () => setEditingUser(null) : undefined}
								submitLabel={editingUser ? 'Update user' : 'Add user'}
							/>
						</div>
					</div>

					<section className="flex min-h-[420px] flex-col rounded-3xl bg-white/10 p-6 shadow-card ring-1 ring-white/10">
						<div className="flex flex-wrap items-center gap-4">
							<div>
								<h2 className="text-xl font-semibold tracking-tight text-white">Users</h2>
								<p className="text-sm text-slate-300">
									View, edit, or remove records. Data refreshes automatically after each change.
								</p>
							</div>
							<button
								type="button"
								onClick={() => setRefreshFlag((f) => f + 1)}
								className="ml-auto inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
							>
								Refresh
							</button>
						</div>

						<div className="mt-6 grow rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-inner">
							{loading ? <p className="text-sm text-slate-300">Loading...</p> : null}
							{error ? <p className="text-sm font-medium text-rose-300">{error}</p> : null}
							{!loading && users.length === 0 ? (
								<p className="text-sm text-slate-300">No users yet. Add one with the form.</p>
							) : null}

							{users.length > 0 ? (
								<div className="mt-4 overflow-hidden rounded-xl border border-white/10">
									<div className="overflow-x-auto">
										<table className="min-w-full divide-y divide-white/10">
											<thead className="bg-white/5 text-left text-xs uppercase tracking-widest text-slate-300">
												<tr>
													<th scope="col" className="px-5 py-3 font-semibold">ID</th>
													<th scope="col" className="px-5 py-3 font-semibold">First name</th>
													<th scope="col" className="px-5 py-3 font-semibold">Last name</th>
													<th scope="col" className="px-5 py-3 font-semibold">Age</th>
													<th scope="col" className="px-5 py-3 font-semibold">Actions</th>
												</tr>
											</thead>
											<tbody className="divide-y divide-white/5 bg-white/5 text-sm text-slate-100">
												{users.map((u) => (
													<tr key={u.id} className="transition hover:bg-emerald-500/10">
														<td className="whitespace-nowrap px-5 py-4 font-semibold text-emerald-300">{u.id}</td>
														<td className="whitespace-nowrap px-5 py-4">{u.firstName}</td>
														<td className="whitespace-nowrap px-5 py-4">{u.lastName}</td>
														<td className="whitespace-nowrap px-5 py-4">{u.age}</td>
														<td className="whitespace-nowrap px-5 py-4">
															<div className="flex flex-wrap items-center gap-2">
																<button
																	type="button"
																	onClick={() => setEditingUser(u)}
																	className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 transition hover:bg-white"
																>
																	Edit
																</button>
																<button
																	type="button"
																	onClick={() => handleDelete(u.id)}
																	className="inline-flex items-center rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white transition hover:bg-rose-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300"
																>
																	Delete
																</button>
															</div>
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</div>
							) : null}
						</div>
					</section>
				</section>
			</div>
		</main>
	);
}


