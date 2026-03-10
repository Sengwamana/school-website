"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

type BookStatus = "available" | "issued" | "reserved" | "maintenance";
type Book = { id: string; barcode: string; title: string; category: string; author: string; status: BookStatus; borrower?: string; dueDate?: string };
type Loan = { id: string; bookId: string; bookTitle: string; borrower: string; classLevel: string; issuedDate: string; dueDate: string; returnedDate?: string; finePaid: boolean };
type Request = { id: string; student: string; classLevel: string; request: string; priority: "High" | "Medium" | "Low" };
type BookForm = { id: string; barcode: string; title: string; category: string; author: string };
type IssueForm = { bookId: string; borrower: string; classLevel: string; issuedDate: string; dueDate: string };

const STORAGE_KEY = "wmhs-library-dashboard";
const FINE_PER_DAY = 300;
const defaultBookForm: BookForm = { id: "", barcode: "", title: "", category: "", author: "" };
const defaultIssueForm: IssueForm = { bookId: "", borrower: "", classLevel: "", issuedDate: "2026-03-10", dueDate: "2026-03-17" };
const statusStyles: Record<BookStatus, string> = {
  available: "bg-green-100 text-green-700 border-green-200",
  issued: "bg-amber-100 text-amber-700 border-amber-200",
  reserved: "bg-blue-100 text-blue-700 border-blue-200",
  maintenance: "bg-slate-200 text-slate-700 border-slate-300",
};

const initialBooks: Book[] = [
  { id: "LIB-001", barcode: "WMHS-MATH-001", title: "Advanced Mathematics for Secondary Schools", category: "Mathematics", author: "R. Nkundimana", borrower: "Aline Uwase", dueDate: "2026-03-12", status: "issued" },
  { id: "LIB-002", barcode: "WMHS-SCI-002", title: "Physics Practical Guide", category: "Science", author: "G. Uwimana", borrower: "Patrick Mugiraneza", dueDate: "2026-03-15", status: "issued" },
  { id: "LIB-003", barcode: "WMHS-LIT-003", title: "Things Fall Apart", category: "Literature", author: "Chinua Achebe", status: "available" },
  { id: "LIB-004", barcode: "WMHS-HUM-004", title: "Rwanda and East African History", category: "Humanities", author: "E. Habineza", borrower: "Kevin Manzi", dueDate: "2026-03-08", status: "issued" },
  { id: "LIB-005", barcode: "WMHS-TECH-005", title: "Introduction to Python", category: "Technology", author: "J. P. Habimana", status: "reserved" },
  { id: "LIB-006", barcode: "WMHS-SCI-006", title: "Biology Revision Workbook", category: "Science", author: "D. Umutesi", status: "maintenance" },
];

const initialLoans: Loan[] = [
  { id: "LOAN-001", bookId: "LIB-001", bookTitle: "Advanced Mathematics for Secondary Schools", borrower: "Aline Uwase", classLevel: "Senior 5 Science", issuedDate: "2026-03-05", dueDate: "2026-03-12", finePaid: false },
  { id: "LOAN-002", bookId: "LIB-002", bookTitle: "Physics Practical Guide", borrower: "Patrick Mugiraneza", classLevel: "Senior 5 Science", issuedDate: "2026-03-07", dueDate: "2026-03-15", finePaid: false },
  { id: "LOAN-003", bookId: "LIB-004", bookTitle: "Rwanda and East African History", borrower: "Kevin Manzi", classLevel: "Senior 3 B", issuedDate: "2026-03-01", dueDate: "2026-03-08", finePaid: false },
];

const initialRequests: Request[] = [
  { id: "REQ-001", student: "Naomi Uwimana", classLevel: "Senior 5 Science", request: "Reserve 'Introduction to Python'", priority: "High" },
  { id: "REQ-002", student: "Gloria Nishimwe", classLevel: "Senior 1 A", request: "Borrow atlas for Geography assignment", priority: "Medium" },
  { id: "REQ-003", student: "Shema Irakoze", classLevel: "Senior 3 B", request: "Extend issue period for literature text", priority: "Low" },
];

const recentTransactions = [
  { action: "Returned", item: "Biology Revision Workbook", time: "30 minutes ago" },
  { action: "Issued", item: "Advanced Mathematics for Secondary Schools", time: "1 hour ago" },
  { action: "Reserved", item: "Introduction to Python", time: "2 hours ago" },
];

const daysLate = (date: string) => Math.max(0, Math.floor((Date.now() - new Date(`${date}T00:00:00`).getTime()) / 86400000));
const loadSavedState = () => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { books?: Book[]; loans?: Loan[]; requests?: Request[] };
  } catch {
    return null;
  }
};

export default function LibrarianDashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [books, setBooks] = useState<Book[]>(() => loadSavedState()?.books ?? initialBooks);
  const [loans, setLoans] = useState<Loan[]>(() => loadSavedState()?.loans ?? initialLoans);
  const [requests, setRequests] = useState<Request[]>(() => loadSavedState()?.requests ?? initialRequests);
  const [query, setQuery] = useState("");
  const [lookupQuery, setLookupQuery] = useState("");
  const [bookForm, setBookForm] = useState<BookForm>(defaultBookForm);
  const [issueForm, setIssueForm] = useState<IssueForm>(defaultIssueForm);
  const [notice, setNotice] = useState("Library changes save automatically in this browser.");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ books, loans, requests }));
  }, [books, loans, requests]);

  const filteredBooks = useMemo(() => {
    const q = query.toLowerCase();
    return books.filter((b) => [b.id, b.barcode, b.title, b.category, b.author, b.borrower ?? ""].some((v) => v.toLowerCase().includes(q)));
  }, [books, query]);

  const lookupBook = useMemo(() => {
    const q = lookupQuery.trim().toLowerCase();
    if (!q) return null;
    return books.find((b) => b.id.toLowerCase() === q || b.barcode.toLowerCase() === q || b.title.toLowerCase().includes(q)) ?? null;
  }, [books, lookupQuery]);

  const activeLoans = useMemo(() => loans.filter((loan) => !loan.returnedDate), [loans]);
  const overdueLoans = useMemo(() => activeLoans.map((loan) => ({ ...loan, lateDays: daysLate(loan.dueDate) })).filter((loan) => loan.lateDays > 0), [activeLoans]);
  const summary = useMemo(() => books.reduce((acc, book) => ({ ...acc, [book.status]: acc[book.status] + 1 }), { available: 0, issued: 0, reserved: 0, maintenance: 0 } as Record<BookStatus, number>), [books]);

  const setBookField = (field: keyof BookForm, value: string) => setBookForm((current) => ({ ...current, [field]: value }));
  const setIssueField = (field: keyof IssueForm, value: string) => setIssueForm((current) => ({ ...current, [field]: value }));

  const addBook = (event: React.FormEvent) => {
    event.preventDefault();
    const id = bookForm.id.trim() || `LIB-${String(books.length + 1).padStart(3, "0")}`;
    const barcode = bookForm.barcode.trim() || `WMHS-${id}`;
    if (!bookForm.title.trim() || !bookForm.category.trim() || !bookForm.author.trim()) return setNotice("Complete title, category, and author before saving.");
    if (books.some((book) => book.id === id || book.barcode === barcode)) return setNotice("Book ID or barcode already exists.");
    setBooks((current) => [{ id, barcode, title: bookForm.title.trim(), category: bookForm.category.trim(), author: bookForm.author.trim(), status: "available" }, ...current]);
    setBookForm(defaultBookForm);
    setNotice(`Added ${bookForm.title.trim()} to the catalogue.`);
  };

  const prepareIssue = (bookId: string) => {
    setIssueForm((current) => ({ ...current, bookId }));
    setNotice(`Selected ${bookId} for issue processing.`);
  };

  const issueBook = (event: React.FormEvent) => {
    event.preventDefault();
    const book = books.find((entry) => entry.id === issueForm.bookId);
    if (!book) return setNotice("Choose a valid book before issuing.");
    if (book.status === "issued") return setNotice("That book is already issued.");
    if (!issueForm.borrower.trim() || !issueForm.classLevel.trim()) return setNotice("Complete borrower details before issuing.");
    const loan: Loan = { id: `LOAN-${String(loans.length + 1).padStart(3, "0")}`, bookId: book.id, bookTitle: book.title, borrower: issueForm.borrower.trim(), classLevel: issueForm.classLevel.trim(), issuedDate: issueForm.issuedDate, dueDate: issueForm.dueDate, finePaid: false };
    setLoans((current) => [loan, ...current]);
    setBooks((current) => current.map((entry) => entry.id === book.id ? { ...entry, status: "issued", borrower: loan.borrower, dueDate: loan.dueDate } : entry));
    setIssueForm(defaultIssueForm);
    setNotice(`Issued ${book.title} to ${loan.borrower}.`);
  };

  const returnBook = (bookId: string) => {
    const book = books.find((entry) => entry.id === bookId);
    if (!book || book.status !== "issued") return setNotice("Only issued books can be returned.");
    setLoans((current) => current.map((loan) => loan.bookId === bookId && !loan.returnedDate ? { ...loan, returnedDate: new Date().toISOString().slice(0, 10) } : loan));
    setBooks((current) => current.map((entry) => entry.id === bookId ? { ...entry, status: "available", borrower: undefined, dueDate: undefined } : entry));
    setNotice(`Returned ${book.title} to available stock.`);
  };

  const reserveBook = (bookId: string) => {
    setBooks((current) => current.map((entry) => entry.id === bookId && entry.status !== "issued" ? { ...entry, status: "reserved" } : entry));
    setNotice(`Updated reservation state for ${bookId}.`);
  };

  const toggleMaintenance = (bookId: string) => {
    setBooks((current) => current.map((entry) => entry.id === bookId && entry.status !== "issued" ? { ...entry, status: entry.status === "maintenance" ? "available" : "maintenance" } : entry));
    setNotice(`Updated maintenance state for ${bookId}.`);
  };

  const markFinePaid = (loanId: string) => {
    setLoans((current) => current.map((loan) => loan.id === loanId ? { ...loan, finePaid: true } : loan));
    setNotice(`Marked fine as paid for ${loanId}.`);
  };

  const clearRequest = (requestId: string) => {
    setRequests((current) => current.filter((request) => request.id !== requestId));
    setNotice(`Cleared library request ${requestId}.`);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f6f6f8] flex items-center justify-center p-4">
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="bg-gradient-to-r from-[#0f766e] to-[#14b8a6] p-8 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white/15"><Icon name="local_library" className="text-4xl text-white" /></div>
            <h1 className="text-2xl font-bold">Librarian Portal</h1>
            <p className="mt-1 text-sm text-teal-100">Library circulation and collection management</p>
          </div>
          <div className="p-8">
            <form onSubmit={(event) => { event.preventDefault(); if (email && password) setIsLoggedIn(true); }} className="space-y-6">
              <input type="email" placeholder="library@wmhs.rw" value={email} onChange={(event) => setEmail(event.target.value)} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20" />
              <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20" />
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f766e] py-3 font-bold text-white transition-colors hover:bg-[#115e59]"><Icon name="login" className="text-xl" />Sign In</button>
            </form>
            <div className="mt-6 text-center"><Link href="/" className="inline-flex items-center gap-1 text-sm text-[#0f766e] hover:underline"><Icon name="arrow_back" className="text-base" />Back to Website</Link></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f6f8]">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f766e] to-[#14b8a6] text-white"><Icon name="local_library" className="text-[24px]" /></div><div><p className="text-lg font-bold text-slate-900">Librarian Dashboard</p><p className="text-xs uppercase tracking-wide text-slate-500">Collection and circulation desk</p></div></div>
          <div className="flex items-center gap-4"><div className="hidden items-center gap-2 text-sm text-slate-500 md:flex"><Icon name="account_circle" className="text-xl" />library@wmhs.rw</div><button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"><Icon name="logout" className="text-base" />Logout</button></div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Library Operations</p><h1 className="mt-2 text-3xl font-black text-slate-900">Manage books, circulation, fines, and borrower records</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">Books, issue records, fines, requests, and new catalogue items now persist in this browser using local storage.</p></div>
          <div className="flex flex-wrap gap-3"><Link href="/admin" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"><Icon name="arrow_back" className="text-[18px]" />Back to admin</Link><span className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-bold text-white"><Icon name="save" className="text-[18px]" />Saved locally</span></div>
        </div>

        <div className="mb-8 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm text-teal-900">{notice}</div>

        <section className="mb-8 grid gap-4 md:grid-cols-3">
          {[
            { label: "Active loans", value: String(activeLoans.length), note: "Books currently with students" },
            { label: "Overdue fines", value: `${overdueLoans.length}`, note: "Borrowers needing follow-up" },
            { label: "Open requests", value: `${requests.length}`, note: "Queue waiting for librarian action" },
          ].map((item) => (
            <article key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-black text-slate-900">{item.value}</p>
              <p className="mt-2 text-sm text-slate-600">{item.note}</p>
            </article>
          ))}
        </section>

        <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[{ label: "Available", value: summary.available, icon: "check_circle", color: "from-green-500 to-green-600" }, { label: "Issued", value: summary.issued, icon: "book", color: "from-amber-500 to-amber-600" }, { label: "Reserved", value: summary.reserved, icon: "bookmark", color: "from-blue-500 to-blue-600" }, { label: "Maintenance", value: summary.maintenance, icon: "build", color: "from-slate-600 to-slate-700" }].map((card) => (
            <article key={card.label} className={`rounded-3xl bg-gradient-to-br ${card.color} p-6 text-white shadow-lg`}><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><Icon name={card.icon} className="text-[24px]" /></div><p className="text-sm font-bold uppercase tracking-wide text-white/80">{card.label}</p><h2 className="mt-2 text-4xl font-black">{card.value}</h2><p className="mt-2 text-sm text-white/85">Current collection status</p></article>
          ))}
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Catalogue</p><h2 className="text-2xl font-black text-slate-900">Library collection overview</h2></div>
                <div className="relative w-full lg:max-w-sm"><Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input type="text" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, ID, borrower, or category" className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 outline-none transition-colors focus:border-[#0f766e]" /></div>
              </div>
              <div className="space-y-4">
                {filteredBooks.map((book) => (
                  <article key={book.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div><div className="mb-2 flex flex-wrap items-center gap-3"><h3 className="text-lg font-bold text-slate-900">{book.title}</h3><span className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusStyles[book.status]}`}>{book.status}</span></div><p className="text-sm text-slate-500">{book.id} | {book.barcode} | {book.category} | {book.author}</p>{book.borrower ? <p className="mt-2 text-sm text-slate-600">Issued to <span className="font-semibold text-slate-900">{book.borrower}</span>{book.dueDate ? ` | Due ${book.dueDate}` : ""}</p> : null}</div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => prepareIssue(book.id)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 transition-colors hover:border-[#0f766e] hover:text-[#0f766e]">Issue</button>
                        <button type="button" onClick={() => returnBook(book.id)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 transition-colors hover:border-[#0f766e] hover:text-[#0f766e]">Return</button>
                        <button type="button" onClick={() => reserveBook(book.id)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 transition-colors hover:border-[#0f766e] hover:text-[#0f766e]">Reserve</button>
                        <button type="button" onClick={() => toggleMaintenance(book.id)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 transition-colors hover:border-[#0f766e] hover:text-[#0f766e]">Maintenance</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Borrower Records</p><h2 className="text-2xl font-black text-slate-900">Active loans</h2></div>
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full"><thead className="bg-slate-50"><tr><th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Borrower</th><th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Book</th><th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Issued</th><th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Due</th></tr></thead><tbody className="divide-y divide-slate-200 bg-white">{activeLoans.map((loan) => <tr key={loan.id}><td className="px-4 py-4"><p className="font-medium text-slate-900">{loan.borrower}</p><p className="text-sm text-slate-500">{loan.classLevel}</p></td><td className="px-4 py-4 text-sm text-slate-700">{loan.bookTitle}</td><td className="px-4 py-4 text-sm text-slate-500">{loan.issuedDate}</td><td className="px-4 py-4 text-sm text-slate-500">{loan.dueDate}</td></tr>)}</tbody></table>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Recent Circulation</p><h2 className="text-2xl font-black text-slate-900">Latest desk activity</h2></div>
              <div className="space-y-4">
                {recentTransactions.map((item) => (
                  <div key={`${item.action}-${item.item}`} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f766e]/10 text-[#0f766e]">
                      <Icon name="sync_alt" className="text-[20px]" />
                    </div>
                    <div className="flex-grow">
                      <p className="font-medium text-slate-900">{item.action}</p>
                      <p className="text-sm text-slate-500">{item.item}</p>
                    </div>
                    <span className="text-sm text-slate-500">{item.time}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Add Book</p>
              <form onSubmit={addBook} className="grid gap-4">
                <input value={bookForm.id} onChange={(event) => setBookField("id", event.target.value)} placeholder="Book ID, e.g. LIB-021" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <input value={bookForm.barcode} onChange={(event) => setBookField("barcode", event.target.value)} placeholder="Barcode, e.g. WMHS-SCI-021" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <input value={bookForm.title} onChange={(event) => setBookField("title", event.target.value)} placeholder="Book title" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <input value={bookForm.category} onChange={(event) => setBookField("category", event.target.value)} placeholder="Category" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <input value={bookForm.author} onChange={(event) => setBookField("author", event.target.value)} placeholder="Author" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#115e59]"><Icon name="playlist_add" className="text-[18px]" />Save book</button>
              </form>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Issue Book</p>
              <form onSubmit={issueBook} className="grid gap-4">
                <select value={issueForm.bookId} onChange={(event) => setIssueField("bookId", event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]"><option value="">Select book</option>{books.filter((book) => book.status !== "issued" && book.status !== "maintenance").map((book) => <option key={book.id} value={book.id}>{book.id} - {book.title}</option>)}</select>
                <input value={issueForm.borrower} onChange={(event) => setIssueField("borrower", event.target.value)} placeholder="Borrower full name" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <input value={issueForm.classLevel} onChange={(event) => setIssueField("classLevel", event.target.value)} placeholder="Class level" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />
                <div className="grid gap-4 sm:grid-cols-2"><input type="date" value={issueForm.issuedDate} onChange={(event) => setIssueField("issuedDate", event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" /><input type="date" value={issueForm.dueDate} onChange={(event) => setIssueField("dueDate", event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" /></div>
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#115e59]"><Icon name="book" className="text-[18px]" />Issue to borrower</button>
              </form>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Barcode / ID Lookup</p>
              <div className="grid gap-4"><input value={lookupQuery} onChange={(event) => setLookupQuery(event.target.value)} placeholder="Enter barcode, book ID, or title" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#0f766e]" />{lookupQuery && !lookupBook ? <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">No book matched that lookup value.</div> : null}{lookupBook ? <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><div className="mb-2 flex items-center gap-3"><h3 className="text-lg font-bold text-slate-900">{lookupBook.title}</h3><span className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${statusStyles[lookupBook.status]}`}>{lookupBook.status}</span></div><p className="text-sm text-slate-500">{lookupBook.id} | {lookupBook.barcode} | {lookupBook.author}</p>{lookupBook.borrower ? <p className="mt-2 text-sm text-slate-600">Borrower: <span className="font-semibold text-slate-900">{lookupBook.borrower}</span>{lookupBook.dueDate ? ` | Due ${lookupBook.dueDate}` : ""}</p> : null}</div> : null}</div>
            </section>

            <section className="rounded-3xl bg-[#0e121b] p-7 text-white shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Fine Tracking</p>
              <div className="space-y-4">{overdueLoans.length === 0 ? <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">No overdue fines are active right now.</div> : overdueLoans.map((loan) => <article key={loan.id} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="mb-2 flex items-center justify-between gap-4"><h3 className="font-bold">{loan.borrower}</h3><span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-700">{loan.lateDays} days late</span></div><p className="text-sm text-slate-300">{loan.bookTitle}</p><p className="mt-2 text-sm text-slate-300">Fine: {loan.lateDays * FINE_PER_DAY} RWF</p><button type="button" onClick={() => markFinePaid(loan.id)} disabled={loan.finePaid} className="mt-3 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50">{loan.finePaid ? "Fine paid" : "Mark fine paid"}</button></article>)}</div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Request Queue</p>
              <div className="space-y-4">{requests.map((request) => <article key={request.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="mb-2 flex items-center justify-between gap-4"><h3 className="font-bold text-slate-900">{request.student}</h3><span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${request.priority === "High" ? "bg-red-100 text-red-700" : request.priority === "Medium" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>{request.priority}</span></div><p className="text-xs uppercase tracking-wide text-slate-500">{request.classLevel}</p><p className="mt-2 text-sm leading-7 text-slate-600">{request.request}</p><button type="button" onClick={() => clearRequest(request.id)} className="mt-3 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 transition-colors hover:border-[#0f766e] hover:text-[#0f766e]">Clear request</button></article>)}</div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
