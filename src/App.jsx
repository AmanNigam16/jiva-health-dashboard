import {
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  CreditCard,
  Edit,
  Eye,
  Filter,
  HeartPulse,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Stethoscope,
  Trash2,
  Truck,
  UserRound,
  UsersRound,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import jivaLogo from "./assets/jiva-health-logo.png";
import {
  addFamilyMember,
  createUser,
  deleteOrder,
  getAddresses,
  getFamilyMembers,
  getOrders,
  getPayments,
  getUser,
  getUsers,
  updateUserStatus
} from "./services/mockApi";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Organization", icon: ClipboardList },
  { label: "User Management", icon: UsersRound, active: true },
  { label: "Services", icon: Package, chevron: true },
  { label: "Consultation", icon: Stethoscope },
  { label: "Lab test Booking", icon: HeartPulse },
  { label: "Medicine Orders", icon: Package },
  { label: "Ambulance booking", icon: Truck },
  { label: "Vendor & Partners", icon: HeartPulse },
  { label: "Report", icon: ClipboardList },
  { label: "User Access", icon: ShieldCheck },
  { label: "Setting", icon: UserRound }
];

const tabConfig = [
  { key: "overview", path: "", label: "Overview", icon: UserRound },
  { key: "orders", path: "orders", label: "Orders & Bookings", icon: Package },
  { key: "payments", path: "payments", label: "Payments", icon: CreditCard },
  { key: "family", path: "family", label: "Family Members", icon: UsersRound }
];

function App() {
  const params = useParams();
  const isDetail = Boolean(params.userId);

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-panel">
        <Topbar />
        <div className="content-wrap">{isDetail ? <UserDetail /> : <UserList />}</div>
      </main>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img className="jiva-logo" src={jivaLogo} alt="Jiva Health" />
      </div>
      <nav className="nav-list">
        {navItems.map((item) => {
          const Icon = item.icon;
          const className = item.active ? "nav-item active" : "nav-item";
          return (
            <Link to={item.active ? "/users" : "#"} className={className} key={item.label}>
              <Icon size={16} strokeWidth={1.9} />
              <span>{item.label}</span>
              {item.chevron && <ChevronDown className="ml-auto" size={13} />}
            </Link>
          );
        })}
      </nav>
      <div className="admin-card">
        <Avatar initials="AD" size="sm" green />
        <div>
          <p>Admin User</p>
          <span>Admin@healthcare.com</span>
        </div>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="topbar">
      <button className="icon-ghost top-menu" aria-label="Menu">
        <Menu size={14} />
      </button>
      <label className="global-search">
        <Search size={16} />
        <input placeholder="Search" />
      </label>
      <div className="top-actions">
        <button className="icon-ghost" aria-label="Toggle theme">
          <Moon size={16} />
        </button>
        <button className="icon-ghost notification" aria-label="Notifications">
          <Bell size={16} />
          <span>1</span>
        </button>
        <Avatar initials="AD" size="xs" green />
      </div>
    </header>
  );
}

function UserList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All Status");
  const [demographic, setDemographic] = useState("All Status");
  const [addOpen, setAddOpen] = useState(false);

  useEffect(() => {
    getUsers({ query, status }).then(setUsers);
  }, [query, status]);

  const stats = useMemo(() => {
    return [
      ["Total User", 6],
      ["Prime User", 5],
      ["Non-Prime User", 10],
      ["Total Family members", 49]
    ];
  }, []);

  const handleCreateUser = async (payload) => {
    await createUser(payload);
    setAddOpen(false);
    setUsers(await getUsers({ query, status }));
  };

  return (
    <>
      <div className="page-heading row-between">
        <div>
          <h1>User Management</h1>
          <p>Manage user accounts and permissions</p>
        </div>
        <button className="dark-btn" onClick={() => setAddOpen(true)}>
          <Plus size={14} /> Add User
        </button>
      </div>

      <section className="stats-grid">
        {stats.map(([label, value], index) => (
          <StatCard key={label} label={label} value={value} green={index > 0} />
        ))}
      </section>

      <section className="filter-row">
        <label className="search-box">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by patient, doctor, or specialty..."
          />
        </label>
        <SelectPill
          value={demographic}
          onChange={setDemographic}
          options={["All Status", "Male", "Female", "13-17 years", "18-35 years", "36-59 years", "60+ years"]}
        />
        <SelectPill value={status} onChange={setStatus} options={["All Status", "Active", "Inactive"]} />
      </section>

      <section className="user-list">
        {users.map((user) => (
          <article className="user-row" key={user.id} onClick={() => navigate(`/users/${user.id}`)}>
            <div className="user-main">
              <Avatar initials={user.initials} />
              <div>
                <h2>{user.name}</h2>
                <div className="tag-row">
                  <Badge>{user.role}</Badge>
                  <Badge tone={user.status === "Active" ? "success" : "muted"}>{user.status}</Badge>
                </div>
                <Badge>{user.userType}</Badge>
              </div>
            </div>
            <div className="contact-block">
              <span>{user.email}</span>
              <span>{user.phone}</span>
            </div>
            <div className="meta-block">
              <span>Joined</span>
              <strong>{user.joined}</strong>
              <small>Last: {user.lastActive}</small>
            </div>
            <div className="appointment-block">
              <span>Appointments</span>
              <strong>{user.appointments}</strong>
            </div>
            <div className="row-actions" onClick={(event) => event.stopPropagation()}>
              <button className="upgrade-btn">Upgrade to Prime</button>
              <button className="light-btn" onClick={() => navigate(`/users/${user.id}`)}>
                <Eye size={14} /> View
              </button>
              <button className="light-btn">
                <Edit size={14} /> Edit
              </button>
            </div>
          </article>
        ))}
      </section>

      {addOpen && <AddUserModal onClose={() => setAddOpen(false)} onSubmit={handleCreateUser} />}
    </>
  );
}

function UserDetail() {
  const { userId = "1", tab } = useParams();
  const navigate = useNavigate();
  const currentTab = tab ?? "overview";
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(userId).then(setUser);
  }, [userId]);

  if (!user) return <div className="loading">Loading...</div>;

  const updateStatus = async (status) => {
    const next = await updateUserStatus(user.id, status);
    setUser(next);
  };

  return (
    <>
      <Link to="/users" className="back-link">
        <span>←</span> Back to User Management
      </Link>
      <section className="detail-hero">
        <div className="detail-person">
          <Avatar initials={user.initials} size="lg" mint />
          <div>
            <h1>{user.name}</h1>
            <div className="tag-row">
              <Badge tone="success">{user.status}</Badge>
              <Badge>{user.role}</Badge>
              <Badge>{user.userType}</Badge>
              <span className="id-text">ID: #{user.id}</span>
            </div>
            <div className="hero-meta">
              <span>
                <CalendarDays size={14} /> Joined {user.joined}
              </span>
              <span>↯ Last active {user.lastActive}</span>
            </div>
          </div>
        </div>
        <div className="detail-actions">
          <button className="upgrade-btn large">Upgrade to Prime</button>
          <StatusDropdown value={user.status} onChange={updateStatus} />
        </div>
      </section>

      <section className="detail-stats">
        <IconStat label="Total Orders" value={user.totalOrders} icon={ClipboardList} tone="blue" />
        <IconStat label="Total Booking & Appointment" value={user.appointments} icon={Stethoscope} />
        <IconStat label="Total Family Member" value={user.totalFamilyMembers} />
        <IconStat label="Total Spent" value={`₹${user.totalSpent.toFixed(2)}`} icon={CreditCard} />
      </section>

      <nav className="tabs">
        {tabConfig.map((item) => {
          const Icon = item.icon;
          const active = currentTab === item.key;
          return (
            <NavLink
              key={item.key}
              to={`/users/${user.id}${item.path ? `/${item.path}` : ""}`}
              className={active ? "tab active" : "tab"}
            >
              <Icon size={15} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {currentTab === "overview" && <OverviewTab user={user} />}
      {currentTab === "orders" && <OrdersTab userId={user.id} />}
      {currentTab === "payments" && <PaymentsTab userId={user.id} />}
      {currentTab === "family" && <FamilyTab userId={user.id} />}
    </>
  );
}

function OverviewTab({ user }) {
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    getAddresses(user.id).then(setAddresses);
  }, [user.id]);

  return (
    <>
      <section className="overview-grid">
        <article className="panel">
          <div className="panel-head">
            <h2>Personal Information</h2>
            <button className="light-btn">
              <Edit size={14} /> Edit
            </button>
          </div>
          <div className="info-list">
            <InfoLine icon={CreditCard} label="Email:" value={user.email} />
            <InfoLine icon={Phone} label="Phone:" value={user.phone} />
            <InfoLine icon={CalendarDays} label="Date of Birth:" value={user.dob} />
            <InfoLine icon={UserRound} label="Gender:" value={user.gender} />
            <InfoLine icon={HeartPulse} label="Blood Group:" value={user.bloodGroup} />
          </div>
        </article>
        <article className="panel address-panel">
          <div className="panel-head">
            <h2>Addresses</h2>
            <button className="light-btn">
              <Plus size={14} /> Add
            </button>
          </div>
          <div className="address-stack">
            {addresses.map((address) => (
              <AddressCard key={address.id} address={address} />
            ))}
          </div>
        </article>
      </section>
      <section className="panel recent-panel">
        <h2>Recent Activity</h2>
        <ActivityRow
          icon={CheckCircle2}
          tone="green"
          title="Consultation Completed"
          detail="with Dr. Sarah Johnson - General Checkup"
          time="2 days ago"
        />
        <ActivityRow
          icon={ClipboardList}
          tone="blue"
          title="Medicine Order Placed"
          detail="Order #1002 - Amoxicillin 250mg"
          time="1 day ago"
        />
        <ActivityRow
          icon={HeartPulse}
          tone="purple"
          title="Lab Test Scheduled"
          detail="Complete Blood Count - City Lab"
          time="3 days ago"
        />
      </section>
    </>
  );
}

function ActivityRow({ icon: Icon, tone, title, detail, time }) {
  return (
    <div className="activity-row">
      <div className={`activity-icon ${tone}`}>
        <Icon size={15} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{detail}</p>
        <span>{time}</span>
      </div>
    </div>
  );
}

function OrdersTab({ userId }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders(userId).then(setOrders);
  }, [userId]);

  const handleDelete = async (id) => setOrders(await deleteOrder(userId, id));
  const orderHistory = orders.filter((order) => order.section === "history");
  const upcomingBookings = orders.filter((order) => order.section === "upcoming");
  const pastBookings = orders.filter((order) => order.section === "past");

  return (
    <div className="booking-panels">
      <ListPanel title="Order History">
        {orderHistory.map((order) => (
          <HistoryRow
            key={order.id}
            icon={Package}
            title={order.title}
            status={order.status}
            item={order.item}
            date={order.date}
            amount={`₹${order.amount.toFixed(2)}`}
            action={
              <>
                <button className="mini-select">
                  {order.status === "Delivered" ? "Delivered" : "Your orde"} <ChevronDown size={12} />
                </button>
                <button className="icon-danger" onClick={() => handleDelete(order.id)} aria-label="Delete order">
                  <Trash2 size={14} />
                </button>
              </>
            }
          />
        ))}
      </ListPanel>
      <ListPanel title="Upcoming Bookings">
        {upcomingBookings.map((booking) => (
          <HistoryRow
            key={booking.id}
            icon={booking.icon === "lab" ? HeartPulse : Stethoscope}
            title={booking.title}
            status={booking.status}
            item={booking.item}
            date={booking.time ? `${booking.date}     ${booking.time}` : booking.date}
            amount={`₹${booking.amount.toFixed(2)}`}
            tone={booking.icon === "lab" ? "pink" : "green"}
            action={
              <>
                <button className="mini-select">
                  {booking.status.toLowerCase()} <ChevronDown size={12} />
                </button>
                <button className="mini-select">
                  Cancel <ChevronDown size={12} />
                </button>
                <button className="icon-danger" onClick={() => handleDelete(booking.id)} aria-label="Delete booking">
                  <Trash2 size={14} />
                </button>
              </>
            }
          />
        ))}
      </ListPanel>
      <ListPanel title="Past Bookings">
        {pastBookings.map((booking) => (
          <HistoryRow
            key={booking.id}
            icon={Truck}
            title={booking.title}
            status={booking.status}
            item={booking.item}
            date={booking.time ? `${booking.date}     ${booking.time}` : booking.date}
            amount={`₹${booking.amount.toFixed(2)}`}
            tone="red"
            action={
              <button className="icon-danger" onClick={() => handleDelete(booking.id)} aria-label="Delete booking">
                <Trash2 size={14} />
              </button>
            }
          />
        ))}
      </ListPanel>
    </div>
  );
}
function PaymentsTab({ userId }) {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    getPayments(userId).then(setPayments);
  }, [userId]);

  return (
    <ListPanel title="Order History">
      {payments.map((payment) => (
        <HistoryRow
          key={payment.id}
          icon={CreditCard}
          title={payment.title}
          status={payment.status}
          item={payment.item}
          date={payment.date}
          amount={`₹${payment.detailAmount.toFixed(2)}`}
          action={<strong className="payment-amount">₹ {payment.amount.toFixed(2)}</strong>}
        />
      ))}
    </ListPanel>
  );
}

function FamilyTab({ userId }) {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    getFamilyMembers(userId).then(setMembers);
  }, [userId]);

  const addMember = async () => {
    const next = await addFamilyMember(userId, { name: "John Williams", relation: "Son" });
    setMembers([next, ...members]);
  };

  return (
    <ListPanel
      title="Order History"
      action={
        <button className="dark-btn" onClick={addMember}>
          <Plus size={14} /> Add Member
        </button>
      }
    >
      {members.map((member) => (
        <article className="family-row" key={member.id}>
          <Avatar initials={member.initials} />
          <div className="family-info">
            <h3>{member.name}</h3>
            <Badge>{member.relation}</Badge>
            <span>
              <Phone size={14} /> {member.phone}
            </span>
            <span>
              <CalendarDays size={14} /> {member.dob}
            </span>
          </div>
          <div className="family-actions">
            <button className="icon-ghost">
              <Edit size={14} />
            </button>
            <button className="icon-danger">
              <Trash2 size={14} />
            </button>
          </div>
        </article>
      ))}
    </ListPanel>
  );
}

function AddUserModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    addressLine: "",
    pin: "",
    city: "",
    state: "",
    country: "India"
  });

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const canSubmit = form.name.trim() && form.email.trim();

  const submit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      name: form.name,
      email: form.email,
      phone: form.phone,
      dob: form.dob,
      gender: form.gender,
      bloodGroup: form.bloodGroup,
      address: {
        line: form.addressLine,
        pin: form.pin,
        city: form.city,
        state: form.state,
        country: form.country
      }
    });
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <form className="modal-card" onSubmit={submit}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>
        <h2>Add New User</h2>
        <p>Create a new user account with role and permissions</p>
        <div className="form-grid">
          <TextField label="Full Name *" placeholder="e.g., John Smith" value={form.name} onChange={(v) => update("name", v)} />
          <TextField label="Email *" placeholder="john.smith@email.com" value={form.email} onChange={(v) => update("email", v)} />
          <TextField label="Phone Number" placeholder="+91 98765 43210" value={form.phone} onChange={(v) => update("phone", v)} />
          <TextField label="Date of Birth" value={form.dob} onChange={(v) => update("dob", v)} />
          <NativeSelect label="Gender" value={form.gender} onChange={(v) => update("gender", v)} options={["Select gender", "Male", "Female", "13-17 years", "18-35 years", "36-59 years", "60+ years"]} />
          <NativeSelect label="Blood Group" value={form.bloodGroup} onChange={(v) => update("bloodGroup", v)} options={["Select blood group", "O+", "A+", "B+", "AB+"]} />
          <TextField wide label="Area Detail" placeholder="House/Flat No., Building Name, Street" value={form.addressLine} onChange={(v) => update("addressLine", v)} />
          <TextField label="Pin Code" placeholder="400001" value={form.pin} onChange={(v) => update("pin", v)} />
          <TextField label="City" placeholder="Mumbai" value={form.city} onChange={(v) => update("city", v)} />
          <NativeSelect label="State" value={form.state} onChange={(v) => update("state", v)} options={["Select state", "Maharashtra", "Uttar Pradesh", "Delhi"]} />
          <TextField label="Country" value={form.country} onChange={(v) => update("country", v)} />
        </div>
        <div className="modal-actions">
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="dark-btn" disabled={!canSubmit}>
            Add User
          </button>
        </div>
      </form>
    </div>
  );
}

function TextField({ label, placeholder, value, onChange, wide }) {
  return (
    <label className={wide ? "field wide" : "field"}>
      <span>{label}</span>
      <input placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function NativeSelect({ label, value, onChange, options }) {
  return (
    <label className="field select-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option value={option.startsWith("Select") ? "" : option} key={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown size={15} />
    </label>
  );
}

function SelectPill({ value, options, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="select-pill">
      <button type="button" className="select-pill-trigger" onClick={() => setOpen((current) => !current)}>
        <Filter size={16} />
        <span>{value}</span>
        <ChevronDown size={13} />
      </button>
      {open && (
        <div className="select-menu">
        {options.map((option) => (
            <button
              type="button"
              key={option}
              className={value === option ? "selected" : ""}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              {option}
              {value === option && <span>✓</span>}
            </button>
        ))}
        </div>
      )}
    </div>
  );
}

function StatusDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="status-control">
      <button className="status-trigger" onClick={() => setOpen((current) => !current)}>
        {value} <ChevronDown size={14} />
      </button>
      {open && (
        <div className="status-menu">
          {["Active", "Inactive"].map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={value === option ? "selected" : ""}
            >
              {option}
              {value === option && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, green }) {
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong className={green ? "green-text" : ""}>{value}</strong>
    </article>
  );
}

function IconStat({ label, value, icon: Icon, tone }) {
  return (
    <article className="icon-stat">
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      {Icon && (
        <div className={tone === "blue" ? "stat-icon blue" : "stat-icon"}>
          <Icon size={21} />
        </div>
      )}
    </article>
  );
}

function Badge({ children, tone }) {
  return <span className={`badge ${tone ?? ""}`}>{children}</span>;
}

function Avatar({ initials, size, green, mint }) {
  const classes = ["avatar", size, green ? "green" : "", mint ? "mint" : ""].filter(Boolean).join(" ");
  return <span className={classes}>{initials}</span>;
}

function InfoLine({ icon: Icon, label, value }) {
  return (
    <div className="info-line">
      <Icon size={15} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function AddressCard({ address }) {
  return (
    <article className="address-card">
      <div className="address-icon">
        <Home size={15} />
      </div>
      <div>
        <div className="address-title">
          <strong>{address.type}</strong>
          {address.isDefault && <Badge>Default</Badge>}
        </div>
        <p>
          {address.line}
          <br />
          {address.city}, {address.state} {address.pin}
          <br />
          {address.country}
        </p>
      </div>
      <div className="address-actions">
        <button className="icon-ghost">
          <Edit size={14} />
        </button>
        <button className="icon-danger">
          <Trash2 size={14} />
        </button>
      </div>
    </article>
  );
}

function ListPanel({ title, children, action }) {
  return (
    <section className="list-panel">
      <div className="panel-head">
        <h2>{title}</h2>
        {action}
      </div>
      <div className="history-stack">{children}</div>
    </section>
  );
}

function HistoryRow({ icon: Icon, title, status, item, date, amount, action, tone }) {
  return (
    <article className="history-row">
      <div className={`history-icon ${tone ?? ""}`}>
        <Icon size={16} />
      </div>
      <div className="history-info">
        <div>
          <h3>{title}</h3>
          <Badge tone={status === "Pending" ? "warning" : "success"}>{status}</Badge>
        </div>
        <p>{item}</p>
        <span>
          {date} <strong>{amount}</strong>
        </span>
      </div>
      <div className="history-action">{action}</div>
    </article>
  );
}

export default App;
