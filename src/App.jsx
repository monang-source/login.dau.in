import { useState } from "react";
import {
  Menu, Search, Bell, ChevronDown, ChevronRight, X, GraduationCap,
  UserRound, LockKeyhole, Eye, EyeOff, Home, CalendarDays, BookOpen,
  CreditCard, Library, LifeBuoy, FileText, Printer, Plus, Minus,
  ClipboardList, Clock3, LogOut, ChevronLeft
} from "lucide-react";

const ACCESS_ROLL = "202501127";
// Independent sign-in credentials. Do not reuse your university password here.
const ACCESS_PASSWORD = "portal-access-2026";

const subjects = [
  ["CO211", "CoCurricular Activities III", "1.00", "P", "Nov-2026"],
  ["CT204", "Signals and Systems", "4.00", "DD", "Nov-2026"],
  ["HM216", "Science, Technology, Society", "3.00", "AA", "Nov-2026"],
  ["IT216", "Design and Analysis of Algorithms", "4.00", "CD", "Nov-2026"],
  ["IT227", "Computer Systems Programming", "4.00", "DD", "Nov-2026"],
  ["PC223", "B Tech Exploration Project II", "1.00", "P", "Nov-2026"],
  ["SC223", "Linear Algebra", "4.00", "CD", "Nov-2026"]
];

function Brand({ light = false }) {
  return <div className={`brand ${light ? "brand-light" : ""}`}>
    <div className="brand-symbol"><GraduationCap size={25} strokeWidth={1.7}/></div>
    <div><strong>Student Portal</strong><small>ACADEMIC SERVICES</small></div>
  </div>;
}

function Login({ onLogin }) {
  const [roll, setRoll] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  return <main className="login-page">
    <div className="login-photo" aria-hidden="true">
      <div className="sky-glow"/><div className="foliage foliage-a"/><div className="foliage foliage-b"/>
      <div className="foliage foliage-c"/><div className="campus-path"/><div className="campus-lawn"/>
      <div className="lamp"><i/></div>
    </div>
    <div className="login-top"><Brand/></div>
    <section className="login-card">
      <div className="login-emblem"><GraduationCap size={29}/></div>
      <div className="login-mini-brand">STUDENT PORTAL</div>
      <h1>Login</h1>
      <p className="login-subtitle">Sign in to access your student account.</p>
      <form onSubmit={(e) => {
        e.preventDefault(); setError("");
        if (roll.trim() === ACCESS_ROLL && password === ACCESS_PASSWORD) onLogin();
        else setError("Incorrect roll number or password.");
      }}>
        <label htmlFor="roll">Roll / Enrollment No / EMP Code</label>
        <input id="roll" value={roll} onChange={e=>setRoll(e.target.value)} placeholder="Enter roll number" autoComplete="username" required/>
        <label htmlFor="password">Password</label>
        <div className="password-field">
          <input id="password" type={visible ? "text" : "password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" autoComplete="current-password" required/>
          <button type="button" className="icon-button" aria-label="Toggle password visibility" onClick={()=>setVisible(!visible)}>{visible?<EyeOff size={17}/>:<Eye size={17}/>}</button>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="login-actions">
          <button className="login-submit" type="submit">LOGIN</button>
          <button className="forgot" type="button" onClick={()=>setError("Password recovery is not available on this independent portal.")}>Forgot Password?</button>
        </div>
      </form>
      <div className="independent-note">Independent student portal interface</div>
    </section>
    <footer className="login-footer">Student Portal <span>Independent service · Not affiliated with a university</span></footer>
  </main>;
}

function StudentPopup({ onClose }) {
  return <div className="modal-shade">
    <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="student-info-title">
      <button className="modal-close" onClick={onClose} aria-label="Close"><X size={16}/></button>
      <div className="modal-tab"><span>1</span> For Your Information</div>
      <p className="modal-instruction">To close this popup, please review the information below.</p>
      <h2 id="student-info-title">For Your Information Only</h2>
      <div className="student-fields">
        <div><label>Enrollment No</label><strong>202501127</strong></div>
        <div><label>Class</label><strong>A</strong></div>
        <div><label>Lab Batch</label><strong>G2</strong></div>
        <div><label>Current CPI</label><strong>2.21</strong></div>
        <div><label>Mentor Name</label><strong className="empty-value">&nbsp;</strong></div>
        <div><label>Mentor Department</label><strong className="empty-value">&nbsp;</strong></div>
        <div><label>Mentor Contact</label><strong className="empty-value">&nbsp;</strong></div>
        <div><label>Mentor Email</label><strong className="empty-value">&nbsp;</strong></div>
        <div><label>Mentor Location</label><strong className="empty-value">&nbsp;</strong></div>
        <div><label>Institute EmailId</label><strong>202501127@dau.ac.in</strong></div>
        <div><label>Password</label><strong className="empty-value">&nbsp;</strong></div>
      </div>
      <p className="modal-warning">PLEASE CHECK YOUR LOGIN ID DAILY FOR E-NOTICES AND CIRCULARS</p>
    </section>
  </div>;
}

const navItems = [
  { name: "Dashboard", icon: Home },
  { name: "Academic", icon: BookOpen },
  { name: "Notices", icon: Bell },
  { name: "Exam", icon: ClipboardList, children: ["Up-Coming Exam / Hall Ticket", "Final Result"] },
  { name: "Time Table", icon: CalendarDays, children: ["Class Time Table", "Exam Time Table"] },
  { name: "E-Content (Download)", icon: FileText },
  { name: "Semester Registration", icon: ClipboardList },
  { name: "Fees", icon: CreditCard },
  { name: "Library", icon: Library },
  { name: "Holiday List", icon: CalendarDays },
  { name: "Help Desk", icon: LifeBuoy }
];

function Sidebar({ open, onClose, onNavigate, active }) {
  const [expanded, setExpanded] = useState("Exam");
  return <>
    {open && <button className="drawer-backdrop" aria-label="Close navigation" onClick={onClose}/>}
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-head">
        <Brand light/>
        <button className="sidebar-close" onClick={onClose} aria-label="Close menu"><X size={19}/></button>
      </div>
      <nav>
        {navItems.map(item => {
          const Icon = item.icon;
          const hasChildren = !!item.children;
          return <div key={item.name}>
            <button className={`nav-row ${active===item.name ? "nav-active" : ""}`} onClick={()=>{
              if (hasChildren) setExpanded(expanded===item.name ? "" : item.name);
              else { onNavigate(item.name); onClose(); }
            }}>
              <Icon size={15}/><span>{item.name}</span>
              {hasChildren && (expanded===item.name ? <ChevronDown size={14}/> : <ChevronRight size={14}/>)}
            </button>
            {hasChildren && expanded===item.name && <div className="nav-children">
              {item.children.map(child=><button key={child} className={`nav-child ${active===child ? "child-active" : ""}`} onClick={()=>{onNavigate(child);onClose();}}>{child}</button>)}
            </div>}
          </div>;
        })}
      </nav>
      <div className="sidebar-bottom">Independent Student Portal</div>
    </aside>
  </>;
}

function Header({ onMenu, onLogout, title }) {
  return <header className="main-header">
    <button className="hamburger" onClick={onMenu} aria-label="Open menu"><Menu size={22}/></button>
    <Brand/>
    <div className="header-actions">
      <button className="header-icon" aria-label="Search"><Search size={18}/></button>
      <button className="header-icon" aria-label="Notifications"><Bell size={18}/></button>
      <button className="profile-button" onClick={onLogout}><span className="avatar"><UserRound size={17}/></span><ChevronDown size={14}/></button>
    </div>
  </header>;
}

function Dashboard() {
  return <div className="dashboard-content">
    <div className="activity-row"><span>Current Activity</span></div>
    <section className="dashboard-block notices"><h2>Notices</h2><p>No new notices available.</p></section>
    <section className="dashboard-block uploads"><h2>New Uploads</h2><p>No recent uploads.</p></section>
    <section className="dashboard-section"><h2>Upcoming Event</h2><div className="empty-panel">No upcoming events.</div></section>
    <section className="dashboard-section attendance"><h2>Attendance</h2>
      <div className="attendance-card"><CalendarDays size={31}/></div>
      <div className="attendance-title">Your Attendance</div>
      <p className="muted">Attendance information will appear here.</p>
    </section>
  </div>;
}

function ResultPage() {
  return <div className="result-page">
    <div className="breadcrumbs"><span>Dashboard</span><ChevronRight size={12}/><span>Result</span></div>
    <div className="semester-pill">Semester III</div>
    <section className="result-card">
      <div className="result-heading">
        <div><h2>Student Portal</h2><p>Credit: 19 <span>Grade Point: 102</span><span>CPI: 5.36</span></p></div>
        <button className="expand-result" aria-label="Result details"><Plus size={15}/></button>
      </div>
      <div className="table-scroll">
        <table className="result-table">
          <thead><tr><th>Subject Code</th><th>Subject Name</th><th>Credit</th><th>Grade</th><th>Provisional Result</th><th>Passing Year</th></tr></thead>
          <tbody>{subjects.map(row=><tr key={row[0]}>{row.slice(0,4).map((cell,i)=><td key={i}>{cell}</td>)}<td><span className="pass-tag">Pass</span></td><td>{row[4]}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="print-row"><button className="print-button" onClick={()=>window.print()}><Printer size={13}/> PRINT RESULT</button></div>
    </section>
    <div className="result-notes">
      <p>Please note:- i). The results being declared / displayed are tentative in nature and are subject to change.</p>
      <p>ii). This result shown is not valid for any official purposes.</p>
      <p>iii). The final results will be declared by the university at a later stage.</p>
    </div>
  </div>;
}

function Placeholder({ title }) {
  return <div className="placeholder-page"><div className="breadcrumbs">Dashboard　/　{title}</div><div className="placeholder-card"><FileText size={34}/><h2>{title}</h2><p>This section has not been configured yet.</p></div></div>;
}

function AppShell({ onLogout }) {
  const [drawer, setDrawer] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [popup, setPopup] = useState(true);
  const isResult = page === "Final Result";
  return <div className="portal-app">
    <Header onMenu={()=>setDrawer(true)} onLogout={onLogout} title={page}/>
    <div className="hero-banner"><div className="hero-overlay"/><div className="hero-brand"><Brand light/></div><div className="hero-caption">Student services and academic information</div></div>
    {isResult ? <ResultPage/> : page==="Dashboard" ? <Dashboard/> : <Placeholder title={page}/>}
    <footer className="site-footer"><Brand light/><span>© 2026 Student Portal. All rights reserved.</span></footer>
    <Sidebar open={drawer} onClose={()=>setDrawer(false)} onNavigate={setPage} active={page}/>
    {popup && <StudentPopup onClose={()=>setPopup(false)}/>}
    <div className="mobile-bottom-bar">
      <button onClick={()=>setPage("Dashboard")} aria-label="Dashboard"><Home size={25}/></button>
      <button onClick={()=>setPage("Academic")} aria-label="Academic"><GraduationCap size={27}/></button>
      <button onClick={()=>setPage("Notices")} aria-label="Notices"><Plus size={29}/></button>
      <button onClick={()=>setPage("Final Result")} aria-label="Results"><FileText size={24}/></button>
    </div>
  </div>;
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  function login() { setAuthenticated(true); setShowPopup(true); }
  return authenticated
    ? <AppShell onLogout={()=>{setAuthenticated(false);setShowPopup(false);}} initialPopup={showPopup}/>
    : <Login onLogin={login}/>;
}