import { useMemo } from "react";
import { StudentResult } from "@shared/api";
import { cn } from "@/lib/utils";

const student: StudentResult = {
  name: "TARUN",
  rollNo: "00220809156857",
  tradeName: "Electrician (NSQF)",
  fatherOrGuardian: "NIHAL SINGH",
  nsqfLevel: 4,
  dob: "30-Jun-2001",
  examMonthYear: "Mar 2025",
  itiNameAndAddress:
    "PR09000250-U.P ITC GHAZIPUR, VILL-ADARSH GAON, POST-HUSAINPUR, DIST-GHAZIPUR U., GHAZIPUR, UTTAR PRADESH-233001",
  resultDate: "01-May-2025",
  resultStatus: "Pass",
  tradeCode: "442",
  admissionYear: "2022",
  itiCode: "PR09000250",
  shift: "2",
  eligibleToReappear: "No",
  unit: "1",
  examCenterAddress:
    "PR09000250-UP ITC - GHAZIPUR, VILL-ADARSH GAON, POST-HUSAINPUR, DIST-GHAZIPUR U.",
  rows: [
    { sno: 1, title: "Trade Theory (Professional Knowledge)**", maxMarks: 100, minPassMarks: 33, marksSecured: 38 },
    { sno: 2, title: "Employability Skills (Core Skill)", maxMarks: 50, minPassMarks: 17, marksSecured: 20 },
    { sno: 3, title: "Trade Practical (Professional Skill) Assessment", maxMarks: 250, minPassMarks: 150, marksSecured: 239 },
    { sno: 4, title: "Formative Assessment", maxMarks: 200, minPassMarks: 120, marksSecured: 194 },
  ],
};

export default function Index() {
  const totals = useMemo(() => {
    const max = student.rows.reduce((a, r) => a + r.maxMarks, 0);
    const min = student.rows.reduce((a, r) => a + r.minPassMarks, 0);
    const secured = student.rows.reduce((a, r) => a + r.marksSecured, 0);
    const passedAll = student.rows.every((r) => r.marksSecured >= r.minPassMarks);
    const status = passedAll ? student.resultStatus : "Fail";
    return { max, min, secured, status };
  }, []);

  return (
    <div className="mx-auto max-w-6xl">
      <section className="bg-white/90 shadow-card ring-1 ring-black/5 rounded-xl overflow-hidden">
        <div className="p-6 md:p-8 border-b bg-white">
          <h2 className="text-lg md:text-xl font-semibold tracking-tight text-slate-800">Trainee Details</h2>
        </div>

        <div className="p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
            {/* Left column */}
            <div className="space-y-3 text-sm">
              <Field label="Roll No" value={student.rollNo} />
              <Field label="Father Name" value={student.fatherOrGuardian} />
              <Field label="Trade Name" value={student.tradeName} />
              <Field label="Date of Birth" value={student.dob} />
              <Field label="ITI Name" value="U.P ITC - Ghazipur" />
              <Field label="Unit" value={student.unit ?? "-"} />
              <Field label="Examination Center Address" value={student.examCenterAddress ?? student.itiNameAndAddress} multiline />
            </div>

            {/* Avatar */}
            <div className="justify-self-center">
              <div className="relative size-20 md:size-24 rounded-full overflow-hidden ring-2 ring-amber-300">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F7b62219f85094ba596362913367a520f%2Fff2dd59388aa4ff1a232da17c3f2a3fc?format=webp&width=240"
                  alt={student.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-3 text-sm">
              <Field label="Name" value={student.name} />
              <Field label="Trade Code" value={student.tradeCode ?? "-"} />
              <Field label="Admission Year" value={student.admissionYear ?? "-"} />
              <Field label="ITI Code" value={student.itiCode ?? "-"} />
              <Field label="Shift" value={student.shift ?? "-"} />
              <Field label="Eligible to Reappear" value={student.eligibleToReappear ?? "-"} />
            </div>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-sm border-separate border-spacing-0">
              <thead>
                <tr>
                  <Th className="rounded-tl-lg">Summative Assessment</Th>
                  <Th>Max. Marks</Th>
                  <Th>Min. Pass Marks</Th>
                  <Th className="rounded-tr-lg">Marks Secured</Th>
                </tr>
              </thead>
              <tbody>
                {student.rows.map((row) => (
                  <tr key={row.sno} className="bg-white">
                    <Td className="text-slate-700">{row.title}</Td>
                    <Td>{row.maxMarks}</Td>
                    <Td>{row.minPassMarks}</Td>
                    <Td className={cn("font-semibold", row.marksSecured >= row.minPassMarks ? "text-emerald-600" : "text-rose-600")}>{row.marksSecured}</Td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-semibold">
                  <Td className="rounded-bl-lg">Total</Td>
                  <Td>{totals.max}</Td>
                  <Td>{totals.min}</Td>
                  <Td className="rounded-br-lg">{totals.secured}</Td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">RESULT DATE :</span>
              <span className="font-medium">{student.resultDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-500">RESULT :</span>
              <StatusPill status={totals.status} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, multiline = false }: { label: string; value: string; multiline?: boolean }) {
  return (
    <div className={cn("space-y-0.5")}> 
      <div className="text-slate-500 text-xs uppercase tracking-wide">{label}</div>
      <div className={cn("font-medium text-slate-800", multiline && "max-w-prose")}>{value}</div>
    </div>
  );
}

function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={cn("bg-slate-100 text-left text-slate-600 font-semibold px-4 py-3 border-b border-slate-200", className)}>
      {children}
    </th>
  );
}

function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <td className={cn("px-4 py-3 border-b border-slate-200 text-slate-700", className)}>{children}</td>
  );
}

function StatusPill({ status }: { status: string }) {
  const color = status.toLowerCase() === "pass" ? "bg-emerald-100 text-emerald-700 ring-emerald-200" : "bg-rose-100 text-rose-700 ring-rose-200";
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", color)}>
      {status}
    </span>
  );
}
