import { useEffect, useMemo, useState } from 'react';
import type { CreateUserInput, User } from '@lib/api';

type Props = {
	initialUser?: User | null;
	onSubmit: (input: CreateUserInput) => Promise<void>;
	onCancel?: () => void;
	submitLabel?: string;
};

/**
 * UserForm handles create/update mutations and mirrors the backend validation rules.
 * It exposes disabled states so consuming pages can reflect submission progress.
 */
export default function UserForm({ initialUser, onSubmit, onCancel, submitLabel }: Props) {
	const [firstName, setFirstName] = useState(initialUser?.firstName ?? '');
	const [lastName, setLastName] = useState(initialUser?.lastName ?? '');
	const [age, setAge] = useState(initialUser?.age?.toString?.() ?? '');
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		setFirstName(initialUser?.firstName ?? '');
		setLastName(initialUser?.lastName ?? '');
		setAge(initialUser?.age?.toString?.() ?? '');
	}, [initialUser]);

	const isValid = useMemo(() => {
		return firstName.trim().length > 0 && lastName.trim().length > 0 && /^\d+$/.test(age) && Number(age) >= 0;
	}, [firstName, lastName, age]);

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (!isValid) {
			setError('Please provide a valid first name, last name, and non-negative age.');
			return;
		}
		setSubmitting(true);
		setError(null);
		try {
			await onSubmit({ firstName: firstName.trim(), lastName: lastName.trim(), age: Number(age) });
			setFirstName('');
			setLastName('');
			setAge('');
		} catch (err: any) {
			setError(err?.message ?? 'Failed to submit');
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-inner transition focus-within:border-emerald-400 focus-within:shadow-emerald-300/30 focus-within:ring-1 focus-within:ring-emerald-300/60"
		>
			<div className="grid gap-4 md:grid-cols-3">
				<label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
					<span>First name</span>
					<input
						value={firstName}
						onChange={(e) => setFirstName(e.target.value)}
						placeholder="John"
						className="w-full rounded-xl border border-slate-200/60 bg-white px-4 py-2.5 text-base font-normal text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
					/>
				</label>
				<label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
					<span>Last name</span>
					<input
						value={lastName}
						onChange={(e) => setLastName(e.target.value)}
						placeholder="Doe"
						className="w-full rounded-xl border border-slate-200/60 bg-white px-4 py-2.5 text-base font-normal text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
					/>
				</label>
				<label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
					<span>Age</span>
					<input
						value={age}
						onChange={(e) => setAge(e.target.value)}
						placeholder="30"
						inputMode="numeric"
						className="w-full rounded-xl border border-slate-200/60 bg-white px-4 py-2.5 text-base font-normal text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
					/>
				</label>
			</div>

			{error ? <p className="mt-3 text-sm font-medium text-rose-500">{error}</p> : null}

			<div className="mt-5 flex flex-wrap items-center gap-3">
				<button
					type="submit"
					disabled={!isValid || submitting}
					className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
				>
					{submitting ? 'Saving...' : submitLabel ?? 'Save'}
				</button>
				{onCancel ? (
					<button
						type="button"
						onClick={onCancel}
						disabled={submitting}
						className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-400 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400"
					>
						Cancel
					</button>
				) : null}
			</div>
		</form>
	);
}


