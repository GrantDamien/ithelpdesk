import React from 'react';
import { 
  Search, Bell, TrendingUp, Timer, CheckCircle, 
  Wrench, ListTodo, Users, Settings, LayoutDashboard, ChevronRight, ChevronDown, Printer, ClipboardList,
  UserPlus, CreditCard, ReceiptText, BarChart3, LogOut, Ticket,
  ArrowRight, ArrowLeft, Plus, FileText, PieChart, Briefcase, Calendar, Mail, AlertCircle, Info, Activity,
  Paperclip, Image as ImageIcon, X, File, Download, BookOpen, MessageSquare, Send
} from 'lucide-react';
import { cn } from '../lib/utils';
import GuavaLogo from '../components/GuavaLogo';

interface DashboardViewProps {
  userType: 'user' | 'technician';
  onLogout: () => void;
}

interface ServicePrice {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  description: string;
}

interface Request {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'waiting-billing' | 'resolved';
  time: string;
  replies: { author: string; message: string; time: string }[];
  attachments?: { name: string; url: string; type: string }[];
  chargeAmount?: number;
  assignedTo?: string;
  assignedBy?: string;
  resolvedAt?: string;
  materialsUsed?: string;
  diagnosis?: string;
  hoursSpent?: number;
  requesterName?: string;
}

interface KnowledgeBaseItem {
  id: string;
  title: string;
  cat: string;
  steps: string[];
}

export default function DashboardView({ userType, onLogout }: DashboardViewProps) {
  const [activeTab, setActiveTab] = React.useState<'dashboard' | 'settings' | 'reports' | 'report-issue' | 'knowledge-base' | 'my-requests' | 'profile' | 'live-chat'>('dashboard');
  const [filter, setFilter] = React.useState<'all' | 'pending' | 'resolved'>('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const searchRef = React.useRef<HTMLDivElement>(null);

  const [profile, setProfile] = React.useState({
    id: userType === 'technician' ? 't1' : 'u5',
    name: userType === 'technician' ? 'Alex Rivera' : 'Sarah Smith',
    email: userType === 'technician' ? 'alex.rivera@core.com' : 'sarah.smith@client.com',
    phone: '+1 (555) 012-3456',
    company: 'Core Systems Inc.',
    department: userType === 'technician' ? 'Field Engineering' : 'Corporate Operations',
    avatar: ''
  });
  const [isEditingProfile, setIsEditingProfile] = React.useState(false);
  const [profileErrors, setProfileErrors] = React.useState<string[]>([]);
  const [chatChannel, setChatChannel] = React.useState<'user' | 'admin'>('user');
  const [selectedRecipientId, setSelectedRecipientId] = React.useState<string | null>(null);
  const [recipientSearchQuery, setRecipientSearchQuery] = React.useState('');
  const [showRecipientSuggestions, setShowRecipientSuggestions] = React.useState(false);
  const recipientSearchRef = React.useRef<HTMLDivElement>(null);
  const [kbFilter, setKbFilter] = React.useState<string>('all');
  const [kbSolutions, setKbSolutions] = React.useState<KnowledgeBaseItem[]>([
    { 
      id: 'kb-1',
      title: "VPN connection dropping or slow", 
      cat: "Connectivity",
      steps: [
        "Verify your local internet speed is at least 10Mbps.",
        "Check if GlobalProtect status is 'Connected'.",
        "Try changing your gateway location to 'North America - Central'.",
        "Restart the GlobalProtect service in Task Manager."
      ] 
    },
    { 
      id: 'kb-2',
      title: "WiFi: Authentication Issues", 
      cat: "Connectivity",
      steps: [
        "Forgot the 'CORE-SECURE' network in your WiFi settings.",
        "Select the network again and use your windows credentials.",
        "Ensure your 'Certificate Trust' is set to 'Automatic'.",
        "If failures persist, check your Node ID expiration date."
      ] 
    },
    { 
      id: 'kb-3',
      title: "Ethernet: No IP Assigned", 
      cat: "Connectivity",
      steps: [
        "Unplug and re-seat the Ethernet cable into the wall jack.",
        "Check for a green blinking light on the NIC (Network Interface Controller).",
        "Run 'ipconfig /renew' in Command Prompt.",
        "Verify your desk port has been activated for the current VLAN."
      ] 
    },
    { 
      id: 'kb-4',
      title: "Password Reset Protocol", 
      cat: "Accounts",
      steps: [
        "Visit the self-service reset portal at sso.core.com.",
        "Enter your Node ID and verify via Authenticator App.",
        "Create a password with at least 12 characters and 1 symbol.",
        "Wait 5 minutes for synchronization across all systems."
      ] 
    },
    { 
      id: 'kb-5',
      title: "MFA: Re-syncing Device", 
      cat: "Accounts",
      steps: [
        "Open the Authenticator app and select 'Settings'.",
        "Tap on 'Device Registration' and ensure it matches your Node ID.",
        "Use the 'Test MFA' button to trigger a push notification.",
        "Call Service Desk if prompt does NOT appear within 30 seconds."
      ] 
    },
    { 
      id: 'kb-6',
      title: "Account Locked: Auto-Unlock Policy", 
      cat: "Accounts",
      steps: [
        "Wait 15 minutes for the automated security lockout to expire.",
        "Do NOT attempt to login during the cooldown period.",
        "Ensure no mobile devices are using old cached passwords.",
        "The system will auto-clear the flag if no further failures occur."
      ] 
    },
    { 
      id: 'kb-7',
      title: "Printer Not Found (Floor 3)", 
      cat: "Hardware",
      steps: [
        "Ensure you are connected to the 'CORE-SECURE' WiFi.",
        "Open 'Devices and Printers' and check if PRT-FL3 is online.",
        "If offline, remove and re-add printer using IP: 10.0.3.45.",
        "Confirm the paper tray 2 is not jammed."
      ] 
    },
    { 
      id: 'kb-8',
      title: "Monitor: No Signal Detected", 
      cat: "Hardware",
      steps: [
        "Verify the DisplayPort/HDMI cable is securely connected at both ends.",
        "Cycle through the 'Input Source' toggle on the monitor buttons.",
        "Power cycle the monitor (unplug for 10 seconds).",
        "Check if your laptop recognizes the display in 'Display Settings'."
      ] 
    },
    { 
      id: 'kb-9',
      title: "Docking Station: Peripheral Failure", 
      cat: "Hardware",
      steps: [
        "Disconnect the USB-C/Thunderbolt cable from your laptop.",
        "Unplug the power brick from the dock for 30 seconds.",
        "Reconnect power first, then plug back into the laptop.",
        "Update Firmware via the 'Dell Command | Update' utility."
      ] 
    },
    { 
      id: 'kb-10',
      title: "Microsoft Teams Audio Issues", 
      cat: "Software",
      steps: [
        "Check Teams -> Settings -> Devices -> Audio settings.",
        "Ensure your 'Node Audio Cluster' is selected as primary.",
        "Update local audio drivers via System Center.",
        "Clear Teams cache: %appdata%\\Microsoft\\Teams and restart."
      ] 
    },
    { 
      id: 'kb-11',
      title: "Outlook: Sync Folders Delay", 
      cat: "Software",
      steps: [
        "Click the 'Send/Receive' tab and select 'Update Folder'.",
        "Check the bottom status bar for 'Connected to Microsoft Exchange'.",
        "If 'Working Offline' is active, toggle it off.",
        "Repair the Outlook Profile via File -> Account Settings."
      ] 
    },
    { 
      id: 'kb-12',
      title: "Browser: Sluggish Performance", 
      cat: "Software",
      steps: [
        "Clear cache and cookies (Ctrl+Shift+Delete).",
        "Disable non-essential extensions in chrome://extensions.",
        "Ensure 'Hardware Acceleration' is enabled in system settings.",
        "Check Task Manager (Shift+Esc) for resource-heavy tabs."
      ] 
    }
  ]);
  const [editingKbItem, setEditingKbItem] = React.useState<KnowledgeBaseItem | null>(null);
  const [showKbModal, setShowKbModal] = React.useState(false);
  const [kbFormData, setKbFormData] = React.useState<{ title: string; cat: string; steps: string[] }>({
    title: '',
    cat: 'Connectivity',
    steps: ['']
  });

  const handleSaveKbItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingKbItem) {
      setKbSolutions(prev => prev.map(item => item.id === editingKbItem.id ? { ...kbFormData, id: item.id } : item));
    } else {
      const newItem: KnowledgeBaseItem = {
        ...kbFormData,
        id: `kb-${Date.now()}`
      };
      setKbSolutions(prev => [newItem, ...prev]);
    }
    setShowKbModal(false);
    setEditingKbItem(null);
    setKbFormData({ title: '', cat: 'Connectivity', steps: [''] });
  };

  const handleEditKbItem = (item: KnowledgeBaseItem) => {
    setEditingKbItem(item);
    setKbFormData({ title: item.title, cat: item.cat, steps: [...item.steps] });
    setShowKbModal(true);
  };

  const [chatMessages, setChatMessages] = React.useState<{ id: string; sender: string; role: string; text: string; timestamp: number; channel?: 'user' | 'admin'; recipientId?: string }[]>([]);

  const mockUsers = [
    { id: 'u1', name: 'James Wilson', department: 'Logistics' },
    { id: 'u2', name: 'Elena Rodriguez', department: 'Operations' },
    { id: 'u3', name: 'Robert Chen', department: 'Finance' },
    { id: 'u4', name: 'Sophie Laurent', department: 'Marketing' },
    { id: 'u5', name: 'Sarah Smith', department: 'Corporate Operations' },
  ];

  const mockAdmins = [
    { id: 'a1', name: 'Principal Admin', role: 'Superuser' },
    { id: 'a2', name: 'Technical Lead', role: 'Admin' },
    { id: 'a3', name: 'System Auditor', role: 'Security' },
  ];

  const mockTechnicians = [
    { id: 't1', name: 'Alex Rivera', role: 'Senior Field Engineer' },
    { id: 't2', name: 'Jordan Vance', role: 'Support Specialist' },
    { id: 't3', name: 'Marcus Thorne', role: 'Network Architect' },
  ];

  const filteredRecipients = React.useMemo(() => {
    let list;
    if (userType === 'technician') {
      list = chatChannel === 'user' ? mockUsers : mockAdmins;
    } else {
      list = mockTechnicians;
    }
    
    return list.filter(r => 
      r.name.toLowerCase().includes(recipientSearchQuery.toLowerCase()) ||
      (r as any).department?.toLowerCase().includes(recipientSearchQuery.toLowerCase()) ||
      (r as any).role?.toLowerCase().includes(recipientSearchQuery.toLowerCase())
    );
  }, [chatChannel, recipientSearchQuery, userType]);

  const selectedRecipientName = React.useMemo(() => {
    const r = [...mockUsers, ...mockAdmins, ...mockTechnicians].find(x => x.id === selectedRecipientId);
    return r ? r.name : null;
  }, [selectedRecipientId]);
  const [activeTechnicians, setActiveTechnicians] = React.useState<string[]>([]);
  const [chatInput, setChatInput] = React.useState('');
  const [socket, setSocket] = React.useState<WebSocket | null>(null);

  React.useEffect(() => {
    if (activeTab === 'live-chat' && !socket) {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}`;
      const newSocket = new WebSocket(wsUrl);

      newSocket.onopen = () => {
        console.log('Connected to chat server');
        newSocket.send(JSON.stringify({
          type: 'chat:init',
          payload: { name: profile.name, role: userType }
        }));
      };

      newSocket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'history') {
          setChatMessages(data.payload);
        } else if (data.type === 'chat:message') {
          setChatMessages(prev => [...prev, data.payload]);
          
          // Add notification if not in live-chat tab or message is from someone else
          if (activeTab !== 'live-chat' && data.payload.sender !== profile.name) {
            setNotifications(prev => [
              {
                id: Date.now(),
                text: `New chat message from ${data.payload.sender}`,
                time: "Just now",
                unread: true
              },
              ...prev
            ]);
          }
        } else if (data.type === 'chat:technicians') {
          setActiveTechnicians(data.payload);
        }
      };

      newSocket.onclose = () => {
        console.log('Disconnected from chat server');
        setSocket(null);
      };

      setSocket(newSocket);
      return () => {
        newSocket.close();
      };
    }
  }, [activeTab]);

  const sendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !socket) return;

    const message = {
      type: 'chat:send',
      payload: {
        sender: profile.name,
        role: userType,
        text: chatInput,
        channel: userType === 'technician' ? chatChannel : 'user',
        recipientId: selectedRecipientId || undefined
      }
    };

    socket.send(JSON.stringify(message));
    setChatInput('');
  };

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
      if (recipientSearchRef.current && !recipientSearchRef.current.contains(event.target as Node)) {
        setShowRecipientSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [selectedTech, setSelectedTech] = React.useState<string | null>(null);
  const [viewMode, setViewMode] = React.useState<'all' | 'mine'>('all');
  const [billingPeriod, setBillingPeriod] = React.useState<'day' | 'week' | 'month' | 'year'>('month');
  const [selectedReportPeriod, setSelectedReportPeriod] = React.useState<'day' | 'week' | 'month' | 'year'>('day');
  const [reportFilterType, setReportFilterType] = React.useState<'my' | 'all'>('all');
  const [showPrintModal, setShowPrintModal] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const notificationRef = React.useRef<HTMLDivElement>(null);

  const technicians = [
    { name: "Alex Rivera", email: "alex.rivera@core.com", role: "Tier 3 Specialist", status: "Available", color: "primary" },
    { name: "Sarah Chen", email: "sarah.chen@core.com", role: "Network Specialist", status: "In Field", color: "secondary" },
    { name: "Marcus Thorne", email: "marcus.thorne@core.com", role: "Hardware Lead", status: "Available", color: "tertiary" },
    { name: "Elena Vance", email: "elena.vance@core.com", role: "Security Analyst", status: "On Break", color: "zinc" }
  ];

  React.useEffect(() => {
    const handleAfterPrint = () => {
      // Small timeout to allow the print dialog to actually finish
      setTimeout(() => setShowPrintModal(false), 500);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const [serviceCatalog, setServiceCatalog] = React.useState<ServicePrice[]>([
    { id: 'S-001', name: 'Software Installation', category: 'Software', basePrice: 50.00, description: 'Basic OS or application setup' },
    { id: 'S-002', name: 'Hardware Repair', category: 'Hardware', basePrice: 150.00, description: 'Internal components fix' },
    { id: 'S-003', name: 'Network Configuration', category: 'Network', basePrice: 85.00, description: 'Router/Switch configuration' },
    { id: 'S-004', name: 'Security Audit', category: 'Security', basePrice: 200.00, description: 'System vulnerability scan' },
  ]);

  const [editingPrice, setEditingPrice] = React.useState<ServicePrice | null>(null);

  const [requests, setRequests] = React.useState<Request[]>([
    {
      id: "#TK-8821",
      title: "Server downtime in Central Hub (R-4)",
      description: "The main server node is unresponsive since the last update.",
      status: 'pending',
      time: "2 minutes ago",
      requesterName: "Sarah Smith",
      replies: []
    },
    {
      id: "#TK-8819",
      title: "Printer configuration issue - Floor 3",
      description: "Unable to connect to the wireless printer on the third floor.",
      status: 'in-progress',
      time: "14 minutes ago",
      requesterName: "John Doe",
      assignedTo: "Alex Rivera",
      assignedBy: "System Admin",
      replies: [{ author: "Alex R.", message: "I'm looking into the driver compatibility now.", time: "5 minutes ago" }]
    },
    {
      id: "#TK-8790",
      title: "Workstation Upgrade - Dept B",
      description: "Memory upgrade and SSD installation for engineering team.",
      status: 'resolved',
      time: "2 days ago",
      requesterName: "Mike Wilson",
      replies: [{ author: "System", message: "Hardware upgrade completed successfully.", time: "1 day ago" }],
      chargeAmount: 450.00,
      assignedTo: "Sarah Chen",
      resolvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      diagnosis: "Installed 32GB DDR4 RAM and 1TB NVMe SSD. Cloned OS and verified boot speed.",
      materialsUsed: "32GB RAM Kit, 1TB SSD, Thermal Paste"
    },
    {
      id: "#TK-8791",
      title: "Mainframe Cooling Node Overhaul",
      description: "Urgent checkup on secondary liquid coolant system.",
      status: 'resolved',
      time: "2 hours ago",
      requesterName: "Sarah Smith",
      replies: [{ author: "Alex R.", message: "Coolant system checked. Performance is inside criteria.", time: "1 hour ago" }],
      chargeAmount: 650.00,
      assignedTo: "Alex Rivera",
      resolvedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      diagnosis: "Cleaned dual redundant liquid cooling pumps, replaced faulty seal rings, and refilled coolant. Thermals stabilized at 45°C.",
      materialsUsed: "CoolPump Seal Gaskets, 2L Non-conductive Coolant liquid"
    },
    {
      id: "#TK-8785",
      title: "Router Replacement - WAN Node 2",
      description: "Replace legacy WAN gateway on secondary routing shelf.",
      status: 'resolved',
      time: "4 days ago",
      requesterName: "John Doe",
      replies: [],
      chargeAmount: 1200.00,
      assignedTo: "Alex Rivera",
      resolvedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      diagnosis: "Replaced aged copper-based WAN router with core optical line terminal. Configured static IP mappings across all subnet levels.",
      materialsUsed: "Core Edge Optical Terminal, LC-LC Fiber Jumpers"
    },
    {
      id: "#TK-8710",
      title: "Fiber Line Splicing - West Wing Trunk",
      description: "Repairs needed for severed trunk in west riser.",
      status: 'resolved',
      time: "15 days ago",
      requesterName: "Mike Wilson",
      replies: [],
      chargeAmount: 850.00,
      assignedTo: "Alex Rivera",
      resolvedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      diagnosis: "Spliced sheared multi-mode optical trunk in west riser closet. Verified optical power levels at -12dBm on all cores.",
      materialsUsed: "Splice Protection Sleeves, SC connectors"
    },
    {
      id: "#TK-8540",
      title: "Substation Switch Switchboard Upgrade",
      description: "Mandatory system power down to commission main protection framework.",
      status: 'resolved',
      time: "75 days ago",
      requesterName: "John Doe",
      replies: [],
      chargeAmount: 2400.00,
      assignedTo: "Alex Rivera",
      resolvedAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString(),
      diagnosis: "Full system power down to commission main power distribution framework. Replaced obsolete electromechanical relays with digital solid state protection units.",
      materialsUsed: "Digital Solid State Relays (DSSR-9), 400A Terminal Connectors"
    },
    {
      id: "#TK-8795",
      title: "Network Latency - Floor 2",
      description: "Users reporting slow speeds on the guest network.",
      status: 'waiting-billing',
      time: "1 hour ago",
      requesterName: "Sarah Smith",
      assignedTo: "Alex Rivera",
      assignedBy: "Sarah Chen",
      replies: [],
      diagnosis: "Found a faulty patch cable in the server room inducing packet loss. Replaced cable and rebooted AP-4.",
      materialsUsed: "CAT6 Patch Cable (2m)"
    }
  ]);

  const suggestions = searchQuery.length > 1 
    ? requests
        .filter(req => {
          if (userType === 'technician') return req.assignedTo === profile.name;
          if (userType === 'user') return req.requesterName === profile.name;
          return true;
        })
        .filter(req => 
          req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          req.title.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5)
    : [];

  const [notifications, setNotifications] = React.useState([
    { id: 1, text: "Technician Alex Rivera assigned to your ticket #TK-8819", time: "5m ago", unread: true },
    { id: 2, text: "System Audit: All systems operational.", time: "1h ago", unread: false },
    { id: 3, text: "New status update regarding TK-8790", time: "2h ago", unread: true },
  ]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const [newIssue, setNewIssue] = React.useState<{ title: string; description: string; attachments: { name: string; url: string; type: string }[] }>({ 
    title: '', 
    description: '', 
    attachments: [] 
  });
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newAttachments = Array.from(files).map((file: File) => ({
      name: file.name,
      url: URL.createObjectURL(file), // Note: In a real app, upload this to a server
      type: file.type.startsWith('image/') ? 'image' : 'file'
    }));

    setNewIssue(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...newAttachments]
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = (index: number) => {
    setNewIssue(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: Request = {
      id: `#TK-${Math.floor(Math.random() * 9000) + 1000}`,
      title: newIssue.title,
      description: newIssue.description,
      status: 'pending',
      time: "Just now",
      replies: [],
      attachments: newIssue.attachments
    };
    setRequests([newReq, ...requests]);
    setNewIssue({ title: '', description: '', attachments: [] });
  };

  const filteredRequests = requests
    .filter(req => {
      const query = searchQuery.toLowerCase();
      if (!query) return true;
      return (
        req.id.toLowerCase().includes(query) ||
        req.title.toLowerCase().includes(query) ||
        req.description.toLowerCase().includes(query)
      );
    })
    .filter(req => {
      if (filter === 'pending') return req.status === 'pending' || req.status === 'in-progress';
      if (filter === 'resolved') {
        return req.status === 'resolved' || req.status === 'waiting-billing';
      }
      if (filter === 'waiting-billing') return req.status === 'waiting-billing';
      return true;
    })
    .filter(req => {
      if (userType === 'technician') {
        return req.assignedTo === profile.name;
      }
      if (userType === 'user') {
        return req.requesterName === profile.name;
      }
      if (selectedTech) return req.assignedTo === selectedTech;
      return true;
    });

  const handleAssign = (reqId: string, tech: string) => {
    setRequests(requests.map(r => r.id === reqId ? { ...r, assignedTo: tech, assignedBy: userType === 'technician' ? "System Admin" : "User", status: 'pending' } : r));
  };

  const handleStartJob = (reqId: string) => {
    setRequests(requests.map(r => r.id === reqId ? { ...r, status: 'in-progress' } : r));
  };

  const updateStatus = (reqId: string, newStatus: Request['status']) => {
    setRequests(requests.map(r => r.id === reqId ? { ...r, status: newStatus } : r));
  };

  const handleResolveTicket = (reqId: string, amount: number, materials: string = "Standard Service Kit", diagnosis: string = "", targetStatus?: 'pending' | 'resolved', hours?: number) => {
    setRequests(requests.map(r => r.id === reqId ? { 
      ...r, 
      materialsUsed: materials, 
      diagnosis, 
      hoursSpent: hours,
      status: targetStatus === 'pending' ? 'pending' : 'waiting-billing', 
    } : r));
  };

  const [followUpMsg, setFollowUpMsg] = React.useState<{ [key: string]: string }>({});

  const handleFollowUp = (reqId: string) => {
    if (!followUpMsg[reqId]) return;
    setRequests(requests.map(r => r.id === reqId ? {
      ...r,
      replies: [...r.replies, { author: "You", message: followUpMsg[reqId], time: "Just now" }]
    } : r));
    setFollowUpMsg(prev => ({ ...prev, [reqId]: "" }));
  };

  const handleBillJob = (reqId: string, amount: number) => {
    setRequests(requests.map(r => r.id === reqId ? { 
      ...r, 
      chargeAmount: amount, 
      status: 'resolved', 
      resolvedAt: new Date().toISOString() 
    } : r));
  };

  const getBillingDataForPeriod = (period: 'day' | 'week' | 'month' | 'year') => {
    const now = new Date();
    return requests
      .filter(r => {
        if (userType !== 'technician') {
          return r.requesterName === profile.name;
        }
        return reportFilterType === 'all' || r.assignedTo === profile.name;
      })
      .filter(r => {
        if (!r.resolvedAt || !r.chargeAmount) return false;
        const resolvedDate = new Date(r.resolvedAt);
        const diffTime = Math.abs(now.getTime() - resolvedDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (period === 'day') return diffDays <= 1;
        if (period === 'week') return diffDays <= 7;
        if (period === 'month') return diffDays <= 30;
        if (period === 'year') return diffDays <= 365;
        return true;
      });
  };

  const getBillingData = () => {
    return getBillingDataForPeriod(billingPeriod);
  };

  const isExpiringSoon = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    const days = diff / (1000 * 60 * 60 * 24);
    return days > 0 && days < 30;
  };

  // Quick Operations States
  const [showAssignModal, setShowAssignModal] = React.useState(false);
  const [showResolveModal, setShowResolveModal] = React.useState(false);
  const [selectedRequestForOp, setSelectedRequestForOp] = React.useState<string | null>(null);
  const [resolveDiagnosis, setResolveDiagnosis] = React.useState("");
  const [resolveMaterials, setResolveMaterials] = React.useState("Standard Service Kit");
  const [resolveHours, setResolveHours] = React.useState<number | string>("");
  const [resolveTargetStatus, setResolveTargetStatus] = React.useState<'pending' | 'resolved'>('resolved');

  const openPricingModal = (req: Request) => {
    setSelectedRequestForOp(req.id);
    setResolveDiagnosis(req.diagnosis || "");
    setResolveMaterials(req.materialsUsed || "Standard Service Kit");
    setResolveHours(req.hoursSpent || "");
    setResolveTargetStatus('resolved');
    setShowResolveModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-container-low text-text-ink relative">
      {/* Assign Technician Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface w-full max-w-xl border-2 border-primary p-10 space-y-8 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b-2 border-surface-container-highest pb-6">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-primary">Assign Technician</h3>
              <button onClick={() => { setShowAssignModal(false); setSelectedRequestForOp(null); }} className="text-zinc-400 hover:text-text-ink">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            
            <div className="space-y-4">
              <label className="micro-label text-black font-black">Select Request</label>
              <select 
                className="w-full h-12 bg-surface-container-low border-2 border-surface-container-highest px-4 text-sm font-bold text-black focus:border-primary outline-none"
                value={selectedRequestForOp || ""}
                onChange={(e) => setSelectedRequestForOp(e.target.value)}
              >
                <option value="" disabled>Choose a pending ticket...</option>
                {requests.filter(r => r.status === 'pending').map(r => (
                  <option key={r.id} value={r.id}>{r.id} - {r.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <label className="micro-label text-black font-black">Available Technicians</label>
              <div className="grid grid-cols-1 gap-3">
                {technicians.map(tech => (
                  <button 
                    key={tech.name}
                    disabled={!selectedRequestForOp}
                    onClick={() => {
                      if (selectedRequestForOp) {
                        handleAssign(selectedRequestForOp, tech.name);
                        setShowAssignModal(false);
                        setSelectedRequestForOp(null);
                      }
                    }}
                    className="flex items-center justify-between p-4 border-2 border-surface-container-highest hover:border-primary transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-surface-container-highest flex items-center justify-center">
                        <Users className="w-5 h-5 text-black group-hover:text-primary" />
                      </div>
                      <div className="text-left">
                        <p className="font-black text-sm text-black">{tech.name}</p>
                        <p className="text-[10px] text-black font-black font-mono">{tech.email}</p>
                        <p className="micro-label text-black font-black">{tech.role}</p>
                      </div>
                    </div>
                    <span className={cn("micro-label font-black px-2 py-1", tech.status === 'Available' ? "text-primary bg-primary/10" : "text-black bg-zinc-100")}>
                      {tech.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resolve Ticket Modal */}
      {showResolveModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface w-full max-w-xl border-2 p-10 space-y-8 animate-in zoom-in-95 duration-200 border-secondary">
            <div className="flex justify-between items-center border-b-2 border-surface-container-highest pb-6">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-secondary">
                Complete Job Submission
              </h3>
              <button onClick={() => { setShowResolveModal(false); setSelectedRequestForOp(null); }} className="text-zinc-400 hover:text-text-ink">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="micro-label text-black font-black">
                  Technician Diagnosis / Comments
                </label>
                <textarea 
                  className="w-full h-32 bg-surface-container-low border-2 border-primary p-4 text-base font-bold text-black outline-none resize-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Explain what was actually done..."
                  value={resolveDiagnosis}
                  onChange={(e) => setResolveDiagnosis(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="micro-label text-black font-black">Materials Used</label>
                  <input 
                    className="w-full h-12 bg-surface-container-low border-2 border-surface-container-highest px-4 text-sm font-bold text-black outline-none focus:border-secondary"
                    value={resolveMaterials}
                    onChange={(e) => setResolveMaterials(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="micro-label text-black font-black">Hours Spent</label>
                  <input 
                    type="number"
                    step="0.5"
                    min="0"
                    placeholder="e.g. 2.5"
                    className="w-full h-12 bg-surface-container-low border-2 border-surface-container-highest px-4 text-sm font-bold text-black outline-none focus:border-secondary"
                    value={resolveHours}
                    onChange={(e) => setResolveHours(e.target.value)}
                  />
                </div>
              </div>

              {userType === 'technician' && (
                <div className="space-y-2">
                  <label className="micro-label text-black font-black">Disposition Status</label>
                  <select 
                    className="w-full h-12 bg-surface-container-low border-2 border-secondary px-4 text-sm font-bold text-black outline-none"
                    value={resolveTargetStatus}
                    onChange={(e) => setResolveTargetStatus(e.target.value as any)}
                  >
                    <option value="resolved">Mark as Resolved</option>
                    <option value="pending">Keep as Pending</option>
                  </select>
                </div>
              )}

              <button 
                onClick={() => {
                  if (selectedRequestForOp) {
                    handleResolveTicket(
                      selectedRequestForOp, 
                      0, 
                      resolveMaterials, 
                      resolveDiagnosis, 
                      userType === 'technician' ? resolveTargetStatus : undefined,
                      resolveHours ? Number(resolveHours) : undefined
                    );
                    setShowResolveModal(false);
                    setSelectedRequestForOp(null);
                    setResolveDiagnosis("");
                    setResolveHours("");
                  }
                }}
                className="w-full py-4 text-white font-label font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all bg-secondary"
              >
                Submit Job for Billing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Print Preview Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md print:bg-white print:p-0">
          <div className="bg-surface w-full max-w-5xl h-[90vh] flex flex-col border-2 border-primary animate-in zoom-in-95 duration-200 print:h-auto print:border-none print:static">
                <div className="flex justify-between items-center p-8 border-b-2 border-surface-container-highest bg-surface-container-low sticky top-0 z-10 print:hidden">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-primary">Print Preview</h3>
                <p className="text-zinc-600 text-xs font-bold">Review the {selectedReportPeriod} resolution list before processing.</p>
                <p className="text-secondary text-[9px] mt-1 font-black italic">* If the print dialog doesn't open, please click "Open in New Tab" at the top right of the preview window.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowPrintModal(false)}
                  className="px-6 py-2 micro-label border-2 border-surface-container-highest hover:bg-surface-container-high transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    window.focus();
                    window.print();
                  }}
                  className="px-8 py-2 micro-label bg-primary text-white shadow-lg shadow-primary/20 hover:brightness-110 transition-all flex items-center gap-2 group"
                >
                  <Printer className="w-4 h-4" />
                  <span>Confirm & Print</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-12 bg-white text-black font-body no-scrollbar print:overflow-visible print:p-0">
              {/* Document Header (Print Style) */}
              <div className="border-b-4 border-primary pb-8 mb-10 flex justify-between items-start">
                <div>
                  <h1 className="text-5xl font-black uppercase tracking-tighter text-primary leading-none">RESOLUTION REPORT</h1>
                  <p className="text-base font-mono mt-4 tracking-tighter">NODE ID: IT-REPORT-{selectedReportPeriod.toUpperCase()}-{new Date().getFullYear()}</p>
                  <p className="text-sm font-bold uppercase tracking-widest mt-1 opacity-70">TIMEFRAME: {selectedReportPeriod === 'day' ? 'Today' : selectedReportPeriod === 'week' ? 'Past 7 Days' : selectedReportPeriod === 'month' ? 'Past 30 Days' : 'Year to Date'}</p>
                </div>
                <div className="text-right">
                  <GuavaLogo size="md" />
                  <div className="mt-6">
                    <p className="micro-label text-zinc-600 font-bold">Assigned Official</p>
                    <p className="text-xl font-bold">
                      {userType === 'technician' 
                        ? (reportFilterType === 'all' ? 'All Technicians (Combined)' : profile.name) 
                        : 'Technical Sector Node'}
                    </p>
                    <p className="text-sm opacity-60">Authentication: VERIFIED</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                {getBillingDataForPeriod(selectedReportPeriod).length > 0 ? (
                  getBillingDataForPeriod(selectedReportPeriod).map((req) => (
                    <div key={req.id} className="border-b border-zinc-100 pb-8 flex flex-col gap-4 page-break-inside-avoid">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-sm font-black bg-[#22c55e] text-white px-2 py-0.5">{req.id}</span>
                            <span className="text-xs font-mono text-zinc-400">DEC: {req.resolvedAt ? new Date(req.resolvedAt).toLocaleString() : 'N/A'}</span>
                          </div>
                          <h4 className="text-2xl font-bold uppercase tracking-tight leading-none">{req.title}</h4>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-primary">${req.chargeAmount?.toFixed(2)}</p>
                          <p className="micro-label text-zinc-400">CHARGE_CODE: REV-402</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-8 text-sm">
                        <div className="space-y-2">
                          <p className="micro-label font-bold text-zinc-500">Node Diagnosis</p>
                          <p className="leading-relaxed border-l-2 border-primary/20 pl-4">{req.diagnosis || 'No technical notes recorded.'}</p>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="micro-label font-bold text-zinc-500 text-xs">Materials / Hardware</p>
                            <p className="text-xs uppercase tracking-wider mt-1">{req.materialsUsed || 'Standard Kit Only'}</p>
                          </div>
                          <div>
                            <p className="micro-label font-bold text-zinc-500 text-xs">Field Technician</p>
                            <p className="text-sm font-bold uppercase">{req.assignedTo || 'System Node'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-20 text-center border-2 border-dashed border-zinc-200">
                    <p className="text-zinc-400">No resolution data available for this sector.</p>
                  </div>
                )}
              </div>

              <div className="mt-20 pt-10 border-t-2 border-zinc-100 flex justify-between items-end italic opacity-40 text-[10px]">
                <p>Auto-generated by Core System Registry. All charges verified by Guava Financial Protocols.</p>
                <div className="w-40 h-10 border-b border-black"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col gap-2 p-8 fixed left-0 h-full w-80 bg-surface border-r border-surface-container-highest z-40 print:hidden">
        <div className="flex flex-col gap-1 mb-8">
          <nav className="flex flex-col gap-1">
            <div className="mt-8 mb-2 px-4 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600">Support Portal</div>
            {userType === 'technician' && (
              <NavItem 
                icon={<LayoutDashboard className="w-5 h-5" />} 
                label="Command Center" 
                active={activeTab === 'dashboard'} 
                onClick={() => setActiveTab('dashboard')}
              />
            )}
            <NavItem 
              icon={<Users className="w-5 h-5" />} 
              label="My Profile" 
              active={activeTab === 'profile'} 
              onClick={() => setActiveTab('profile')}
            />
            {userType === 'user' && (
              <NavItem 
                icon={<Ticket className="w-5 h-5" />} 
                label="My Requests" 
                active={activeTab === 'my-requests' || (userType === 'user' && activeTab === 'dashboard')} 
                onClick={() => setActiveTab('my-requests')}
              />
            )}
            {userType === 'user' && (
              <>
                <NavItem 
                  icon={<Plus className="w-5 h-5" />} 
                  label="Report New Issue" 
                  active={activeTab === 'report-issue'} 
                  onClick={() => setActiveTab('report-issue')}
                />
                <NavItem 
                  icon={<BookOpen className="w-5 h-5" />} 
                  label="Knowledge Base" 
                  active={activeTab === 'knowledge-base'} 
                  onClick={() => setActiveTab('knowledge-base')}
                />
              </>
            )}
            
            <NavItem 
              icon={<MessageSquare className="w-5 h-5" />} 
              label="Live Chat" 
              active={activeTab === 'live-chat'} 
              onClick={() => setActiveTab('live-chat')}
            />

            {userType === 'technician' && (
              <>
                <NavItem 
                  icon={<BookOpen className="w-5 h-5" />} 
                  label="Knowledge Base" 
                  active={activeTab === 'knowledge-base'} 
                  onClick={() => setActiveTab('knowledge-base')}
                />
                <NavItem 
                  icon={<ClipboardList className="w-5 h-5" />} 
                  label="Reports" 
                  active={activeTab === 'reports'} 
                  onClick={() => setActiveTab('reports')}
                />
              </>
            )}
            
            <button 
              onClick={onLogout}
              className="flex items-center gap-3 px-4 py-4 bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-all duration-300 mt-10 micro-label font-black uppercase tracking-[0.2em] border-l-4 border-secondary shadow-lg shadow-secondary/5"
            >
              <LogOut className="w-4 h-4" />
              <span>logout</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn("flex-1 lg:ml-80 flex flex-col min-h-screen pb-24 lg:pb-8 print:ml-0 print:pb-0", showPrintModal && "print:hidden")}>
        {/* Header */}
        <header className="flex justify-between items-center w-full px-10 h-24 bg-surface-container-high border-b border-surface-container-highest sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-4">
            <button 
              onClick={onLogout}
              className="lg:hidden p-2 text-zinc-400 hover:text-text-ink transition-colors mr-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative group hidden md:flex items-center" ref={searchRef}>
              <Search className="absolute left-4 w-4 h-4 text-zinc-400 group-focus-within:text-primary transition-colors" />
              <input 
                type="text"
                placeholder="Search tickets or nodes..."
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                className="bg-surface-container-low border-2 border-surface-container-highest focus:border-primary pl-11 pr-4 py-2 text-xs font-bold uppercase tracking-wider outline-none transition-all w-64 group-focus-within:w-80"
              />
              
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-surface shadow-2xl border border-surface-container-highest z-50 overflow-hidden">
                  <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-surface-container-low border-b border-surface-container-highest">
                    Suggestions
                  </div>
                  {suggestions.map(req => (
                    <button
                      key={req.id}
                      className="w-full text-left px-4 py-3 hover:bg-surface-container-high transition-colors flex flex-col gap-1 border-b border-surface-container-highest last:border-0"
                      onClick={() => {
                        setSearchQuery(req.id);
                        setShowSuggestions(false);
                        setActiveTab('my-requests');
                      }}
                    >
                      <span className="text-[10px] font-black text-[#22c55e] uppercase">{req.id}</span>
                      <span className="text-xs font-bold text-zinc-800 line-clamp-1 uppercase">{req.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-secondary hover:brightness-110 transition-all relative"
              >
                <Bell className="w-5 h-5 fill-secondary/10" />
                {notifications.some(n => n.unread) && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-secondary animate-pulse shadow-sm shadow-secondary/50"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-4 w-80 bg-surface border-2 border-primary shadow-2xl z-[100] animate-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b-2 border-surface-container-highest flex justify-between items-center bg-surface-container-low">
                    <span className="micro-label font-black uppercase text-primary">Notifications</span>
                    <span className="bg-primary text-white text-[10px] px-2 py-0.5 font-bold uppercase">{notifications.filter(n => n.unread).length} New</span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.map(n => (
                      <div key={n.id} className={cn(
                        "p-4 border-b border-surface-container-highest hover:bg-surface-container-low transition-colors cursor-pointer group",
                        n.unread && "bg-primary/5"
                      )}>
                        <p className={cn("text-xs leading-relaxed", n.unread ? "font-black text-black" : "text-zinc-500 font-medium")}>
                          {n.text}
                        </p>
                        <p className="text-[10px] mt-2 font-black text-secondary group-hover:opacity-100 transition-opacity uppercase">{n.time}</p>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
                      setShowNotifications(false);
                    }}
                    className="w-full py-3 bg-surface-container-high micro-label font-bold text-center text-zinc-400 hover:text-primary transition-colors"
                  >
                    Mark all as read
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="p-10 space-y-12">
          {activeTab === 'reports' ? (
            <div className="space-y-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b-2 border-surface-container-highest pb-8 print:hidden">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter text-primary mb-2">Technical Reports</h2>
                    <p className="text-zinc-600 font-bold font-body">Generate and export system performance and resolution metrics.</p>
                  </div>
                  
                  {/* Scope Selection */}
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Report Scope:</span>
                    <div className="flex bg-surface-container-low border-2 border-surface-container-highest p-1">
                      <button
                        onClick={() => setReportFilterType('all')}
                        className={cn(
                          "px-4 py-1 flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest transition-all",
                          reportFilterType === 'all' ? "bg-primary text-white" : "text-zinc-500 hover:text-black"
                        )}
                      >
                        All Technicians
                      </button>
                      <button
                        onClick={() => setReportFilterType('my')}
                        className={cn(
                          "px-4 py-1 flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest transition-all",
                          reportFilterType === 'my' ? "bg-primary text-white" : "text-zinc-500 hover:text-black"
                        )}
                      >
                        My Operations ({profile.name})
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowPrintModal(true)}
                    className="flex items-center gap-2 px-6 py-4 bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Combined Report</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { id: 'day', label: 'Daily Report', period: 'Today' },
                  { id: 'week', label: 'Weekly Summary', period: 'Last 7 Days' },
                  { id: 'month', label: 'Monthly Digest', period: 'Last 30 Days' },
                  { id: 'year', label: 'Annual Analytics', period: 'Year to Date' }
                ].map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedReportPeriod(item.id as any)}
                    className={cn(
                      "p-8 bg-surface flex flex-col gap-6 cursor-pointer transition-all group",
                      selectedReportPeriod === item.id ? "ring-2 ring-primary/20" : "hover:bg-surface-container-low"
                    )}
                  >
                    <div>
                      <h3 className="font-label font-bold uppercase tracking-widest text-sm mb-1">{item.label}</h3>
                      <p className="micro-label text-zinc-400 lowercase">{item.period} Resolution Set</p>
                    </div>
                    <div className="pt-4 border-t-2 border-surface-container-highest space-y-4">
                      <div className="flex justify-between items-center">
                      <span className="micro-label text-zinc-700 font-bold">Tickets Affected</span>
                        <span className="text-sm font-black text-text-ink">{getBillingDataForPeriod(item.id as any).length}</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedReportPeriod(item.id as any);
                          setShowPrintModal(true);
                        }}
                        className="w-full py-3 bg-surface-container-high text-zinc-600 hover:bg-primary hover:text-white transition-all micro-label flex items-center justify-center gap-2 font-bold"
                      >
                        <Printer className="w-4 h-4" />
                        Print
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Jobs List for Selected Period */}
              <div className="space-y-6 pt-10 border-t-2 border-surface-container-highest">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-text-ink">
                      {selectedReportPeriod === 'day' ? 'Today\'s' : selectedReportPeriod === 'week' ? 'Weekly' : selectedReportPeriod === 'month' ? 'Monthly' : 'Annual'} Resolution List
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-bold">Showing {getBillingDataForPeriod(selectedReportPeriod).length} resolved tickets</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {getBillingDataForPeriod(selectedReportPeriod).length > 0 ? (
                    getBillingDataForPeriod(selectedReportPeriod).map((req) => (
                      <div key={req.id} className="bg-surface p-6 border-2 border-surface-container-highest flex flex-col md:flex-row md:items-center justify-between gap-6 print:border-zinc-200">
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-black text-[#22c55e]">{req.id}</span>
                            <span className="micro-label text-zinc-400">{req.resolvedAt ? new Date(req.resolvedAt).toLocaleDateString() : ''}</span>
                          </div>
                          <p className="font-bold text-lg text-text-ink uppercase tracking-tight">{req.title}</p>
                          <p className="text-xs text-zinc-600 line-clamp-1 italic">{req.diagnosis || 'No diagnosis provided'}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            type="button"
                            onClick={() => {
                              window.focus();
                              window.print();
                            }}
                            className="p-2 border-2 border-surface-container-highest hover:border-primary transition-all text-zinc-400 hover:text-primary print:hidden"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <div className="text-right">
                            <p className="micro-label text-zinc-400">Assigned To</p>
                            <p className="text-sm font-bold">{req.assignedTo || 'Unassigned'}</p>
                            {req.chargeAmount && <p className="text-sm font-mono font-bold text-secondary mt-1">${req.chargeAmount.toFixed(2)}</p>}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-20 bg-surface-container-low border-2 border-dashed border-surface-container-highest flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 bg-surface-container-high flex items-center justify-center mb-6">
                        <ListTodo className="w-8 h-8 text-zinc-300" />
                      </div>
                      <p className="text-zinc-500 font-body">No resolved jobs found for this period.</p>
                      <p className="micro-label text-zinc-400 mt-2">Adjust your node protocols or check back later.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 pt-10 border-t-2 border-surface-container-highest">
                <div className="xl:col-span-2 space-y-8">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-text-ink">Report Generation Options</h3>
                  <div className="space-y-6">
                    {[
                      { title: "Standard Operations Report", desc: "Includes all resolution notes, materials used, and primary technician signatures." },
                      { title: "Hardware Efficiency Log", desc: "Focuses on hardware replacements and material consumption metrics." },
                      { title: "SLA Compliance Matrix", desc: "Detailed breakdown of ticket age vs. resolution times per node." }
                    ].map((opt, i) => (
                      <div key={i} className="flex items-start gap-6 p-6 bg-surface-container-low border-2 border-surface-container-highest">
                        <div className="mt-1">
                      <div className="w-5 h-5 border-2 border-primary rounded-none flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-none"></div>
                      </div>
                        </div>
                        <div>
                          <h4 className="font-label font-black uppercase tracking-widest text-sm mb-1">{opt.title}</h4>
                          <p className="text-xs text-zinc-500 font-body leading-relaxed max-w-xl">{opt.desc}</p>
                        </div>
                        <button className="ml-auto micro-label text-primary font-bold hover:underline">Select Layer</button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-surface-container-high border-2 border-surface-container-highest p-8">
                    <h4 className="micro-label text-primary font-bold mb-6 flex items-center gap-2">
                       <AlertCircle className="w-4 h-4" />
                       Audit Protocol
                    </h4>
                    <p className="text-xs text-zinc-500 font-body leading-relaxed mb-6">
                      Historical reports are cached for 24 hours. Any structural node failures or CRITICAL priority updates will trigger an immediate cache invalidation.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-secondary"></div>
                        <span className="micro-label text-zinc-600 font-bold">Node Integrity: 100%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary"></div>
                        <span className="micro-label text-zinc-600 font-bold">Reporting Layer: Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'settings' ? (
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b-2 border-surface-container-highest pb-4">
                <h3 className="text-xl font-black uppercase tracking-tight text-primary">System Node Settings</h3>
              </div>
              <div className="bg-surface p-10 border-2 border-surface-container-highest space-y-8">
                <div className="space-y-4">
                  <h4 className="micro-label text-zinc-400 font-bold tracking-widest">Authentication Node</h4>
                  <div className="p-6 bg-surface-container-low border border-surface-container-highest flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-tight">{userType === 'technician' ? 'Technician Account' : 'Standard User Node'}</p>
                      <p className="text-xs text-zinc-500 font-medium">Status: ACTIVE_VERIFIED</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="micro-label text-zinc-400 font-bold tracking-widest">Notification Protocol</h4>
                  <div className="flex items-center gap-4 py-4 border-b border-surface-container-highest">
                    <div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                       <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">Email Alerts // ENABLED</span>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'report-issue' && userType === 'user' ? (
            <div className="max-w-3xl mx-auto py-12 px-6">
            <div className="bg-surface p-10 shadow-2xl shadow-primary/5">
                <div className="flex items-center gap-4 mb-10 border-b-2 border-surface-container-highest pb-6">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center">
                    <Plus className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black uppercase tracking-tight text-primary">Report your issue</h3>
                  </div>
                </div>

                <form onSubmit={(e) => { handleSubmitRequest(e); setActiveTab('dashboard'); }} className="space-y-8">
                  <div className="space-y-3">
                    <label className="micro-label text-black font-black uppercase tracking-widest">Issue Summary</label>
                    <input 
                      value={newIssue.title}
                      onChange={(e) => setNewIssue({...newIssue, title: e.target.value})}
                      className="w-full h-16 bg-surface-container-low px-6 text-xl font-bold text-black outline-none transition-all placeholder:text-zinc-300 rounded-none border-none focus:ring-2 focus:ring-primary/20"
                      placeholder="What needs resolving?"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="micro-label text-black font-black uppercase tracking-widest">Detailed Description</label>
                    <textarea 
                      value={newIssue.description}
                      onChange={(e) => setNewIssue({...newIssue, description: e.target.value})}
                      className="w-full h-48 bg-surface-container-low p-6 text-lg font-bold text-black outline-none transition-all resize-none placeholder:text-zinc-300 rounded-none border-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Provide full technical context..."
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="micro-label text-black font-black block uppercase tracking-widest">Attachments (Screenshots / Files)</label>
                    <input 
                      type="file" 
                      multiple 
                      className="hidden" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                    />
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-4 px-8 py-6 border-2 border-dashed border-primary/30 text-primary hover:bg-primary/5 hover:border-primary transition-all w-full group"
                    >
                      <Paperclip className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                      <span className="micro-label font-black uppercase tracking-widest text-base">Attach Technical Evidence</span>
                    </button>

                    {newIssue.attachments.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                        {newIssue.attachments.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between p-4 bg-surface-container-high border border-surface-container-highest">
                            <div className="flex items-center gap-4 overflow-hidden">
                              {file.type === 'image' ? (
                                <ImageIcon className="w-5 h-5 text-primary shrink-0" />
                              ) : (
                                <File className="w-5 h-5 text-secondary shrink-0" />
                              )}
                              <span className="text-sm font-bold truncate">{file.name}</span>
                            </div>
                            <button 
                              type="button"
                              onClick={() => removeAttachment(idx)}
                              className="text-zinc-400 hover:text-secondary p-2"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full h-20 bg-primary text-white font-label font-bold uppercase tracking-[0.2em] text-sm hover:brightness-110 active:scale-[0.99] transition-all shadow-xl shadow-primary/20 rounded-none group flex items-center justify-center gap-4"
                  >
                    <span>submit request</span>
                    <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                  </button>
                  <p className="text-center text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-6 bg-surface-container-low py-4 border-2 border-surface-container-highest">
                    Note: By initializing, you confirm all data is accurate for diagnostics.
                  </p>
                  </div>
                </form>
              </div>
            </div>
          ) : activeTab === 'knowledge-base' ? (
            <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center justify-between border-b-2 border-surface-container-highest pb-6">
                <h2 className="text-4xl font-black uppercase tracking-tighter text-primary">Knowledge Base</h2>
                <div className="flex items-center gap-4">
                  {userType === 'technician' && (
                    <button 
                      onClick={() => {
                        setEditingKbItem(null);
                        setKbFormData({ title: '', cat: 'Connectivity', steps: [''] });
                        setShowKbModal(true);
                      }}
                      className="px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/20"
                    >
                      <Plus className="w-4 h-4" /> Add New Solution
                    </button>
                  )}
                  <span className="micro-label text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-4 h-4 text-primary" /> Sector Node: Help-01
                  </span>
                </div>
              </div>

              {/* KB Modal */}
              {showKbModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
                  <div className="bg-surface w-full max-w-2xl border-2 border-surface-container-highest shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden">
                    <div className="p-6 border-b-2 border-surface-container-highest bg-surface-container-low flex justify-between items-center">
                      <h3 className="text-xl font-black uppercase tracking-tighter text-primary">
                        {editingKbItem ? 'Edit Knowledge Base Item' : 'New Knowledge Base Item'}
                      </h3>
                      <button onClick={() => setShowKbModal(false)} className="text-zinc-400 hover:text-text-ink">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                    <form onSubmit={handleSaveKbItem} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                      <div className="space-y-2">
                        <label className="micro-label font-black text-zinc-500 uppercase tracking-widest">Problem Title</label>
                        <input 
                          required
                          value={kbFormData.title}
                          onChange={e => setKbFormData({...kbFormData, title: e.target.value})}
                          className="w-full h-12 bg-surface-container-low px-4 font-bold text-sm outline-none border border-transparent focus:border-primary/30"
                          placeholder="e.g. WiFi: Authentication Issues"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="micro-label font-black text-zinc-500 uppercase tracking-widest">Category</label>
                        <select 
                          value={kbFormData.cat}
                          onChange={e => setKbFormData({...kbFormData, cat: e.target.value})}
                          className="w-full h-12 bg-surface-container-low px-4 font-bold text-sm outline-none border border-transparent focus:border-primary/30 appearance-none capitalize"
                        >
                          {['Connectivity', 'Software', 'Hardware', 'Accounts'].map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="space-y-4">
                        <label className="micro-label font-black text-zinc-500 uppercase tracking-widest block">Resolution Steps</label>
                        {kbFormData.steps.map((step, idx) => (
                          <div key={idx} className="flex gap-2">
                            <input 
                              required
                              value={step}
                              onChange={e => {
                                const newSteps = [...kbFormData.steps];
                                newSteps[idx] = e.target.value;
                                setKbFormData({...kbFormData, steps: newSteps});
                              }}
                              className="flex-1 h-12 bg-surface-container-low px-4 font-bold text-xs outline-none border border-transparent focus:border-primary/30"
                              placeholder={`Step ${idx + 1}`}
                            />
                            {kbFormData.steps.length > 1 && (
                              <button 
                                type="button"
                                onClick={() => {
                                  const newSteps = kbFormData.steps.filter((_, i) => i !== idx);
                                  setKbFormData({...kbFormData, steps: newSteps});
                                }}
                                className="w-12 h-12 bg-surface-container-high text-secondary flex items-center justify-center hover:bg-secondary/10"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                        <button 
                          type="button"
                          onClick={() => setKbFormData({...kbFormData, steps: [...kbFormData.steps, '']})}
                          className="text-[10px] font-black uppercase text-primary hover:underline flex items-center gap-2"
                        >
                          <Plus className="w-3 h-3" /> Add Step
                        </button>
                      </div>
                      <div className="pt-4">
                        <button 
                          type="submit"
                          className="w-full py-4 bg-primary text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all"
                        >
                          Save Solution
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Connectivity', icon: <Activity className="w-5 h-5" />, count: kbSolutions.filter(s => s.cat === 'Connectivity').length },
                  { title: 'Software', icon: <FileText className="w-5 h-5" />, count: kbSolutions.filter(s => s.cat === 'Software').length },
                  { title: 'Hardware', icon: <Wrench className="w-5 h-5" />, count: kbSolutions.filter(s => s.cat === 'Hardware').length },
                  { title: 'Accounts', icon: <Users className="w-5 h-5" />, count: kbSolutions.filter(s => s.cat === 'Accounts').length },
                ].map((cat) => (
                  <button 
                    key={cat.title} 
                    onClick={() => setKbFilter(cat.title)}
                    className={cn(
                      "bg-surface p-6 border-2 transition-all group flex flex-col gap-4 text-left",
                      kbFilter === cat.title ? "border-primary ring-2 ring-primary/20" : "border-surface-container-highest hover:border-primary"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 bg-surface-container-high flex items-center justify-center transition-colors",
                      kbFilter === cat.title ? "text-primary" : "text-zinc-400 group-hover:text-primary"
                    )}>
                      {cat.icon}
                    </div>
                    <div>
                      <h4 className="font-black uppercase tracking-widest text-xs">{cat.title}</h4>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase">{cat.count} Solutions Available</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between mt-8">
                  <h3 className="text-xl font-black uppercase tracking-tight text-text-ink flex items-center gap-3">
                    <Info className="w-5 h-5 text-secondary" /> {kbFilter === 'all' ? 'Common IT Solutions' : `${kbFilter} Solutions`}
                  </h3>
                  {kbFilter !== 'all' && (
                    <button 
                      onClick={() => setKbFilter('all')}
                      className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline flex items-center gap-2"
                    >
                      <X className="w-3 h-3" /> Reset Filter
                    </button>
                  )}
                </div>
                
                {kbSolutions.filter(item => kbFilter === 'all' || item.cat === kbFilter).map((item, idx) => (
                  <div key={item.id} className="bg-surface border-2 border-surface-container-highest overflow-hidden">
                    <div className="p-6 flex items-center justify-between bg-surface-container-low border-b border-surface-container-highest">
                      <div className="flex items-center gap-4">
                        <span className="bg-black text-[9px] font-black text-white px-2 py-0.5 tracking-tighter uppercase whitespace-nowrap">NODE RESOLVE #{idx + 100}</span>
                        <h4 className="font-bold text-sm uppercase tracking-tight">{item.title}</h4>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="micro-label text-zinc-400 font-bold uppercase tracking-widest">{item.cat}</span>
                        {userType === 'technician' && (
                          <button 
                            onClick={() => handleEditKbItem(item)}
                            className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline"
                          >
                            Edit Node
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="p-8">
                      <ul className="space-y-3">
                        {item.steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex gap-4">
                            <span className="text-secondary font-black text-xs font-mono">[{sIdx + 1}]</span>
                            <p className="text-xs text-zinc-600 font-bold uppercase tracking-widest leading-relaxed">{step}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {kbFilter === 'all' && userType === 'user' && (
                <div className="bg-secondary/10 border-l-4 border-secondary p-8 flex flex-col md:flex-row items-center justify-between gap-6 mt-12">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-secondary text-white flex items-center justify-center">
                      <MessageSquare className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight text-secondary">Ready for Real-time Assistance?</h3>
                      <p className="text-sm font-bold text-zinc-600 uppercase tracking-widest mt-1">Connect instantly with our available technical specialists.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('live-chat')}
                    className="px-8 py-4 bg-secondary text-white font-black uppercase tracking-[0.2em] text-xs hover:brightness-110 transition-all shadow-xl shadow-secondary/20"
                  >
                    Start Live Chat
                  </button>
                </div>
              )}
            </div>
          ) : activeTab === 'live-chat' ? (
            <div className="h-[calc(100vh-200px)] flex flex-col max-w-6xl mx-auto bg-surface border-2 border-surface-container-highest animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="p-6 border-b-2 border-surface-container-highest flex items-center justify-between bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-secondary text-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-tighter text-text-ink">Live Chat</h2>
                    <p className="text-[10px] text-secondary font-black uppercase tracking-widest">
                      {userType === 'technician' 
                        ? (chatChannel === 'user' ? `Channel: Communication with User ${selectedRecipientName ? `[${selectedRecipientName}]` : ''}` : `Channel: System Administration ${selectedRecipientName ? `[${selectedRecipientName}]` : ''}`)
                        : (activeTechnicians.length > 0 
                            ? `Technician: ${activeTechnicians.join(', ')}` 
                            : 'Real-time Technical Support')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="micro-label font-black text-green-600 uppercase">System Online</span>
                </div>
              </div>

              <div className="flex flex-1 min-h-0">
                <div className="w-72 border-r-2 border-surface-container-highest flex flex-col bg-surface-container-lowest">
                  {userType === 'technician' ? (
                    <div className="p-4 border-b-2 border-surface-container-highest space-y-4">
                      <div className="flex gap-1">
                        <button 
                          onClick={() => { setChatChannel('user'); setSelectedRecipientId(null); }}
                          className={cn(
                            "flex-1 py-2 text-[8px] font-black uppercase tracking-widest transition-all",
                            chatChannel === 'user' ? "bg-secondary text-white" : "bg-white text-secondary border border-secondary hover:bg-secondary/5"
                          )}
                        >
                          Users
                        </button>
                        <button 
                          onClick={() => { setChatChannel('admin'); setSelectedRecipientId(null); }}
                          className={cn(
                            "flex-1 py-2 text-[8px] font-black uppercase tracking-widest transition-all",
                            chatChannel === 'admin' ? "bg-black text-white" : "bg-white text-black border border-black hover:bg-black/5"
                          )}
                        >
                          Admins
                        </button>
                      </div>
                      <div className="relative" ref={recipientSearchRef}>
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          type="text"
                          placeholder={`Search ${chatChannel}s...`}
                          value={recipientSearchQuery}
                          onFocus={() => setShowRecipientSuggestions(true)}
                          onChange={(e) => {
                            setRecipientSearchQuery(e.target.value);
                            setShowRecipientSuggestions(true);
                          }}
                          className="w-full h-10 pl-10 pr-4 bg-surface-container-low border border-surface-container-highest text-xs font-bold text-black focus:border-secondary outline-none transition-all uppercase"
                        />
                        
                        {showRecipientSuggestions && recipientSearchQuery.length > 0 && (
                          <div className="absolute left-0 right-0 top-full mt-1 bg-surface border-2 border-surface-container-highest shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            {filteredRecipients.length > 0 ? (
                              <div className="py-2">
                                {filteredRecipients.slice(0, 5).map(suggestion => (
                                  <button
                                    key={suggestion.id}
                                    onClick={() => {
                                      setSelectedRecipientId(suggestion.id);
                                      setRecipientSearchQuery("");
                                      setShowRecipientSuggestions(false);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-surface-container-low flex flex-col transition-colors border-b border-surface-container-highest last:border-0"
                                  >
                                    <span className="text-[10px] font-black uppercase text-black">{suggestion.name}</span>
                                    <span className="text-[8px] font-bold uppercase text-zinc-500">
                                      {(suggestion as any).department || (suggestion as any).role}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <div className="p-4 text-center">
                                <p className="text-[10px] font-black uppercase text-zinc-400">No matches found</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 border-b-2 border-surface-container-highest">
                      <p className="micro-label text-zinc-400 font-black uppercase tracking-widest mb-4">Available Technicians</p>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input
                          type="text"
                          placeholder="Search technicians..."
                          value={recipientSearchQuery}
                          onChange={(e) => setRecipientSearchQuery(e.target.value)}
                          className="w-full h-10 pl-10 pr-4 bg-surface-container-low border border-surface-container-highest text-xs font-bold text-black focus:border-secondary outline-none transition-all uppercase"
                        />
                      </div>
                    </div>
                  )}
                  <div className="flex-1 overflow-y-auto no-scrollbar">
                    {filteredRecipients.map(r => (
                      <button
                        key={r.id}
                        onClick={() => setSelectedRecipientId(r.id)}
                        className={cn(
                          "w-full text-left p-4 border-b border-surface-container-highest transition-all group",
                          selectedRecipientId === r.id ? "bg-secondary/10 border-l-4 border-l-secondary" : "hover:bg-surface-container-low"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 flex items-center justify-center text-[10px] font-black text-white",
                            userType === 'user' ? "bg-primary" : (chatChannel === 'user' ? "bg-secondary" : "bg-black")
                          )}>
                            {r.name.charAt(0)}
                          </div>
                          <div>
                            <p className={cn(
                              "text-[10px] font-black uppercase tracking-tight",
                              selectedRecipientId === r.id ? (userType === 'user' ? "text-primary" : "text-secondary") : "text-black"
                            )}>{r.name}</p>
                            <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">{(r as any).department || (r as any).role}</p>
                          </div>
                          {userType === 'user' && activeTechnicians.includes(r.name) && (
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full ml-auto animate-pulse" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 flex flex-col min-h-0">
                  <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-surface-container-low/30 no-scrollbar">
                    {chatMessages.filter(m => {
                      if (!selectedRecipientId) return false;
                      const recipient = [...mockUsers, ...mockAdmins, ...mockTechnicians].find(x => x.id === selectedRecipientId);
                      if (!recipient) return false;
                      
                      const isRelevantChannel = userType === 'technician' ? (m.channel || 'user') === chatChannel : (m.channel || 'user') === 'user';
                      if (!isRelevantChannel) return false;

                      return (m.sender === profile.name && m.recipientId === selectedRecipientId) || 
                             (m.sender === recipient.name && m.recipientId === profile.id);
                    }).length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                        <MessageSquare className="w-16 h-16 mb-4" />
                        <p className="text-sm font-black uppercase tracking-widest">
                          {!selectedRecipientId ? (userType === 'user' ? "Select a technician to begin support" : "Select a recipient to begin") : "Awaiting Communication..."}
                        </p>
                        <p className="text-[10px] uppercase font-bold mt-2">Send a message to initialize connection.</p>
                      </div>
                    ) : (
                      chatMessages
                        .filter(m => {
                          if (!selectedRecipientId) return false;
                          const recipient = [...mockUsers, ...mockAdmins, ...mockTechnicians].find(x => x.id === selectedRecipientId);
                          if (!recipient) return false;
                          
                          const isRelevantChannel = userType === 'technician' ? (m.channel || 'user') === chatChannel : (m.channel || 'user') === 'user';
                          if (!isRelevantChannel) return false;

                          return (m.sender === profile.name && m.recipientId === selectedRecipientId) || 
                                 (m.sender === recipient.name && m.recipientId === profile.id);
                        })
                        .map((msg) => (
                        <div key={msg.id} className={cn(
                          "flex flex-col max-w-[80%] gap-1",
                          msg.sender === profile.name ? "ml-auto items-end" : "items-start"
                        )}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{msg.sender}</span>
                        <span className={cn(
                          "px-2 py-0.5 text-[8px] font-black uppercase border",
                          msg.role === 'technician' ? "border-primary text-primary bg-primary/10" : 
                          msg.role === 'admin' ? "border-black text-white bg-black" :
                          "border-zinc-300 text-zinc-500"
                        )}>
                          {msg.role}
                        </span>
                      </div>
                      <div className={cn(
                        "p-4 text-sm font-bold uppercase tracking-tight",
                        msg.sender === profile.name 
                          ? "bg-secondary text-white rounded-none border-b-4 border-secondary-dark shadow-lg shadow-secondary/10" 
                          : "bg-white border-2 border-surface-container-highest text-black rounded-none"
                      )}>
                        {msg.text}
                      </div>
                      <span className="text-[8px] font-black text-zinc-300 uppercase mt-1">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={sendChatMessage} className="p-6 border-t-2 border-surface-container-highest bg-surface">
                <div className="flex gap-4">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={selectedRecipientId 
                      ? `Message ${selectedRecipientName}...` 
                      : (userType === 'technician' ? "Select a recipient..." : "Select a technician...")}
                    disabled={!selectedRecipientId}
                    className="flex-1 h-14 bg-surface-container-low border-2 border-surface-container-highest px-6 text-sm font-bold text-black focus:border-secondary outline-none transition-all uppercase"
                  />
                  <button 
                    type="submit"
                    disabled={!chatInput.trim() || !selectedRecipientId}
                    className="w-14 h-14 bg-secondary text-white flex items-center justify-center hover:brightness-110 disabled:opacity-50 disabled:grayscale transition-all shadow-lg shadow-secondary/20"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : activeTab === 'profile' ? (
            <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center justify-between border-b-2 border-surface-container-highest pb-6">
                <h2 className="text-4xl font-black uppercase tracking-tighter text-primary">My Profile</h2>
                <div className="flex items-center gap-4">
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Left Column: Avatar & Main Info */}
                <div className="md:col-span-1 space-y-6">
                   <div className="bg-surface p-8 shadow-2xl shadow-black/5 border-2 border-surface-container-highest relative group">
                      <div className="aspect-square bg-surface-container-low flex items-center justify-center relative overflow-hidden group">
                        {profile.avatar ? (
                          <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <Users className="w-20 h-20 text-zinc-200 group-hover:scale-110 transition-transform duration-500" />
                        )}
                        <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer">
                          <ImageIcon className="w-8 h-8 text-white mb-2" />
                          <span className="text-[10px] text-white font-black uppercase tracking-widest">Add profile picture</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                setProfile({ ...profile, avatar: URL.createObjectURL(file) });
                              }
                            }}
                          />
                        </label>
                      </div>
                      <div className="mt-8 text-center px-4">
                        {isEditingProfile ? (
                          <input 
                            type="text"
                            value={profile.name}
                            onChange={(e) => setProfile({...profile, name: e.target.value})}
                            className="w-full text-center text-xl font-black uppercase tracking-tight text-text-ink bg-surface-container-low border-b-2 border-secondary outline-none p-2 mb-2"
                            placeholder="User Name"
                          />
                        ) : (
                          <h3 className="text-2xl font-black uppercase tracking-tight text-text-ink">{profile.name}</h3>
                        )}
                        {userType === 'technician' && (
                          <p className="micro-label text-primary font-black mt-1 uppercase tracking-[0.2em]">Technician</p>
                        )}
                      </div>
                   </div>
                </div>

                {/* Right Column: Editable Fields */}
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-surface p-10 shadow-2xl shadow-black/5 space-y-8 border-2 border-surface-container-highest">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="micro-label text-secondary font-black uppercase tracking-widest flex items-center gap-2">
                             <Mail className="w-3 h-3" /> Email
                          </label>
                          <input 
                            type="email"
                            value={profile.email}
                            readOnly={!isEditingProfile}
                            onChange={(e) => {
                              const val = e.target.value.toLowerCase();
                              setProfile({...profile, email: val});
                            }}
                            className={`w-full h-14 bg-surface-container-low border-b-2 ${isEditingProfile ? 'border-secondary' : 'border-surface-container-high'} focus:border-secondary px-4 text-sm font-bold text-black outline-none transition-all uppercase ${!isEditingProfile && 'cursor-default'}`}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="micro-label text-secondary font-black uppercase tracking-widest flex items-center gap-2">
                             <CreditCard className="w-3 h-3" /> Phone number
                          </label>
                          <input 
                            type="text"
                            value={profile.phone}
                            readOnly={!isEditingProfile}
                            onChange={(e) => setProfile({...profile, phone: e.target.value})}
                            className={`w-full h-14 bg-surface-container-low border-b-2 ${isEditingProfile ? 'border-secondary' : 'border-surface-container-high'} focus:border-secondary px-4 text-sm font-bold text-black outline-none transition-all uppercase ${!isEditingProfile && 'cursor-default'}`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="micro-label text-secondary font-black uppercase tracking-widest flex items-center gap-2">
                             <Briefcase className="w-3 h-3" /> Company name
                          </label>
                          <input 
                            type="text"
                            value={profile.company}
                            readOnly={!isEditingProfile}
                            onChange={(e) => setProfile({...profile, company: e.target.value})}
                            className={`w-full h-14 bg-surface-container-low border-b-2 ${isEditingProfile ? 'border-secondary' : 'border-surface-container-high'} focus:border-secondary px-4 text-sm font-bold text-black outline-none transition-all uppercase ${!isEditingProfile && 'cursor-default'}`}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="micro-label text-secondary font-black uppercase tracking-widest flex items-center gap-2">
                             <LayoutDashboard className="w-3 h-3" /> Department
                          </label>
                          <input 
                            type="text"
                            value={profile.department}
                            readOnly={!isEditingProfile}
                            onChange={(e) => setProfile({...profile, department: e.target.value})}
                            className={`w-full h-14 bg-surface-container-low border-b-2 ${isEditingProfile ? 'border-secondary' : 'border-surface-container-high'} focus:border-secondary px-4 text-sm font-bold text-black outline-none transition-all uppercase ${!isEditingProfile && 'cursor-default'}`}
                          />
                        </div>
                      </div>

                      {profileErrors.length > 0 && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                          <div className="flex items-center gap-2 text-red-700 mb-2">
                             <AlertCircle className="w-4 h-4" />
                             <span className="micro-label font-black uppercase">Validation Intercept</span>
                          </div>
                          <ul className="space-y-1">
                            {profileErrors.map((err, idx) => (
                              <li key={idx} className="text-[10px] text-red-600 font-bold uppercase tracking-widest leading-none">• {err}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="pt-8 border-t-2 border-surface-container-highest">
                        <button 
                          className={`w-full h-16 bg-secondary hover:brightness-110 text-white font-black uppercase tracking-[0.3em] text-xs transition-all shadow-xl active:scale-[0.98]`}
                          onClick={() => {
                            if (!isEditingProfile) {
                              setIsEditingProfile(true);
                              setProfileErrors([]);
                              return;
                            }
                            
                            // Validation
                            const errors = [];
                            if (!profile.name.trim()) errors.push("you have left out the user name");
                            if (!profile.email.trim()) errors.push("you have left out the email");
                            if (!profile.phone.trim()) errors.push("you have left out the phone number");
                            if (!profile.company.trim()) errors.push("you have left out the company name");
                            if (!profile.department.trim()) errors.push("you have left out the department");
                            
                            if (errors.length > 0) {
                              setProfileErrors(errors);
                              return;
                            }

                            setProfileErrors([]);
                            
                            // Show some feedback
                            const btn = document.activeElement as HTMLButtonElement;
                            const originalText = "Save Profile";
                            btn.innerText = "UPDATING...";
                            btn.disabled = true;
                            
                            setTimeout(() => {
                              btn.innerText = "PROFILE UPDATED";
                              setIsEditingProfile(false);
                              setTimeout(() => {
                                btn.disabled = false;
                              }, 1500);
                            }, 1000);
                          }}
                        >
                          {isEditingProfile ? 'Save Profile' : 'Edit Profile'}
                        </button>
                      </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (activeTab === 'my-requests' || (activeTab === 'dashboard' && userType === 'user')) ? (
            <div className="space-y-12 max-w-5xl mx-auto">
              {/* Metrics Grid */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <MetricCard 
                  label={userType === 'technician' ? "Assigned Requests" : "Total Requests"} 
                  value={userType === 'technician' 
                    ? requests.filter(r => r.assignedTo === profile.name).length.toString() 
                    : requests.filter(r => r.requesterName === profile.name).length.toString()
                  } 
                  trend="+12% vs last month" 
                  trendIcon={<TrendingUp className="w-4 h-4" />}
                  color="primary"
                  active={filter === 'all'}
                  onClick={() => { setFilter('all'); setSelectedTech(null); }}
                />
                <MetricCard 
                  label={userType === 'technician' ? "Requests Pending" : "Pending Requests"} 
                  value={(userType === 'technician' 
                    ? requests.filter(r => r.assignedTo === profile.name && (r.status === 'pending' || r.status === 'in-progress'))
                    : requests.filter(r => r.requesterName === profile.name && (r.status === 'pending' || r.status === 'in-progress'))
                  ).length.toString()} 
                  trend="Avg. wait: 14m"
                  trendIcon={<Timer className="w-4 h-4" />}
                  color="secondary"
                  active={filter === 'pending'}
                  onClick={() => { setFilter('pending'); setSelectedTech(null); }}
                />
                <MetricCard 
                  label={userType === 'technician' ? `Requests Resolved` : `Resolved Requests`} 
                  value={(userType === 'technician' 
                    ? requests.filter(r => r.assignedTo === profile.name && (r.status === 'resolved' || r.status === 'waiting-billing')).length 
                    : requests.filter(r => r.requesterName === profile.name && (r.status === 'resolved' || r.status === 'waiting-billing')).length
                  ).toString()} 
                  trend="98% SLA Compliance"
                  trendIcon={<CheckCircle className="w-4 h-4" />}
                  color="tertiary"
                  active={filter === 'resolved'}
                  onClick={() => { setFilter('resolved'); setSelectedTech(null); }}
                />
              </section>

              <div className="flex items-center justify-between border-b-2 border-surface-container-highest pb-6">
                <h2 className="text-4xl font-black uppercase tracking-tighter text-secondary">My Active Requests</h2>
                <div className="flex items-center gap-4">
                  <span className="micro-label text-zinc-400 font-bold uppercase"><span className="text-secondary">{requests.length} TICKETS IN QUEUE</span></span>
                </div>
              </div>

              <div className="space-y-12">
                {filteredRequests.length > 0 ? (
                    filteredRequests.map(req => (
                    <div key={req.id} className={cn(
                      "bg-surface p-10 hover:bg-surface-container-low transition-all group shadow-2xl shadow-black/5 relative overflow-hidden",
                      req.status === 'resolved' ? "border-primary" : "border-secondary"
                    )}>
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 -rotate-45 translate-x-12 -translate-y-12 group-hover:bg-primary/10 transition-colors" />
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b-2 border-surface-container-highest">
                        <div>
                          <p className="micro-label text-zinc-400 font-black mb-4 flex items-center gap-2">
                            <span className={cn(
                              "w-2 h-2",
                              "bg-[#22c55e] animate-pulse"
                            )} />
                          </p>
                          <div className="flex items-center gap-4 mb-2">
                            <span className="text-sm font-black text-[#22c55e] bg-[#22c55e]/5 px-2 py-1">{req.id}</span>
                            <span className="micro-label text-secondary font-bold">{req.time}</span>
                            {req.assignedTo && <span className="micro-label text-secondary font-black px-2 border-x border-zinc-200">Tech: {req.assignedTo}</span>}
                            {req.requesterName && <span className="micro-label text-zinc-500 font-black px-2 border-r border-zinc-200">User: {req.requesterName}</span>}
                          </div>
                          <h4 className="text-2xl font-black text-text-ink uppercase tracking-tight">{req.title}</h4>
                        </div>
                        <div className="relative group/status">
                          <select 
                            value={req.status}
                            onChange={(e) => updateStatus(req.id, e.target.value as any)}
                            className={cn(
                              "px-8 py-1.5 micro-label font-black border-2 uppercase tracking-widest appearance-none bg-transparent outline-none cursor-pointer pr-10",
                              "border-[#22c55e] text-[#22c55e]"
                            )}
                          >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="waiting-billing">Audit Pending</option>
                            <option value="resolved">Resolved</option>
                          </select>
                          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400 group-hover/status:text-primary transition-colors" />
                        </div>
                      </div>
                      
                      <p className="text-base text-zinc-800 font-bold mb-8 leading-relaxed border-l-4 border-surface-container-highest pl-6">{req.description}</p>
                      
                      {req.attachments && req.attachments.length > 0 && (
                        <div className="mb-8 space-y-3">
                          <p className="micro-label text-zinc-400 font-black tracking-widest">TECHNICAL ATTACHMENTS</p>
                          <div className="flex flex-wrap gap-4">
                            {req.attachments.map((file, idx) => (
                              <a 
                                key={idx} 
                                href={file.url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center gap-4 px-5 py-4 bg-surface-container-low border-2 border-surface-container-highest hover:border-primary transition-all group max-w-sm"
                              >
                                {file.type === 'image' ? (
                                  <ImageIcon className="w-6 h-6 text-primary" />
                                ) : (
                                  <File className="w-6 h-6 text-secondary" />
                                )}
                                <div className="overflow-hidden">
                                  <p className="text-sm font-black truncate">{file.name}</p>
                                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-black mt-0.5">Open Evidence Node</p>
                                </div>
                                <Download className="w-4 h-4 ml-auto text-zinc-300 group-hover:text-primary transition-colors" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {req.replies.length > 0 && (
                        <div className="mt-8 pt-8 border-t-2 border-surface-container-highest space-y-6">
                            <h5 className="micro-label text-secondary font-black tracking-widest uppercase">Communication Log ({req.replies.length})</h5>
                          <div className="space-y-4">
                            {req.replies.map((reply, idx) => (
                              <div key={idx} className={cn(
                                "p-6 border-l-4",
                                reply.author === "You" ? "bg-primary/5 border-primary ml-12" : "bg-surface-container-low border-secondary mr-12"
                              )}>
                                <div className="flex justify-between mb-3">
                                  <span className="text-xs font-black uppercase tracking-widest">{reply.author}</span>
                                  <span className="micro-label text-secondary font-bold">{reply.time}</span>
                                </div>
                                <p className="text-sm font-bold text-zinc-700 leading-relaxed italic">"{reply.message}"</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {req.status !== 'resolved' && (
                        <div className="mt-8 space-y-2">
                          <label className="micro-label text-secondary font-black block">Follow up question</label>
                          <div className="flex gap-3">
                                  <input 
                                    value={followUpMsg[req.id] || ""}
                                    onChange={(e) => setFollowUpMsg({ ...followUpMsg, [req.id]: e.target.value })}
                                    className="flex-1 h-12 bg-surface-container-low border-2 border-primary/20 focus:border-primary px-6 text-sm font-bold text-black outline-none transition-all rounded-none"
                                    placeholder="Type a follow-up briefing..."
                                  />
                            <button 
                              onClick={() => handleFollowUp(req.id)}
                              className="px-8 bg-primary text-white micro-label font-black uppercase tracking-widest transition-all hover:brightness-110 active:scale-[0.98]"
                            >
                              Send Message
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                    <div className="py-32 flex flex-col items-center justify-center text-center bg-surface border-2 border-dashed border-surface-container-highest">
                      <div className="w-20 h-20 bg-surface-container-high flex items-center justify-center mb-8">
                        <Ticket className="w-10 h-10 text-zinc-200" />
                      </div>
                      <h4 className="text-2xl font-black uppercase tracking-tight text-zinc-300">No active incidents found</h4>
                      <p className="text-zinc-400 mt-2 font-medium max-w-xs">Your node is currently operating within stable parameters.</p>
                    </div>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Metrics Grid */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <MetricCard 
                  label={userType === 'technician' ? "Assigned Requests" : "Total Requests"} 
                  value={userType === 'technician' 
                    ? requests.filter(r => r.assignedTo === profile.name).length.toString() 
                    : requests.filter(r => r.requesterName === profile.name).length.toString()
                  } 
                  trend="+12% vs last month" 
                  trendIcon={<TrendingUp className="w-4 h-4" />}
                  color="primary"
                  active={filter === 'all'}
                  onClick={() => { setFilter('all'); setSelectedTech(null); }}
                />
                <MetricCard 
                  label={userType === 'technician' ? "Requests Pending" : "Pending Requests"} 
                  value={(userType === 'technician' 
                    ? requests.filter(r => r.assignedTo === profile.name && (r.status === 'pending' || r.status === 'in-progress'))
                    : requests.filter(r => r.requesterName === profile.name && (r.status === 'pending' || r.status === 'in-progress'))
                  ).length.toString()} 
                  trend="Avg. wait: 14m"
                  trendIcon={<Timer className="w-4 h-4" />}
                  color="secondary"
                  active={filter === 'pending'}
                  onClick={() => { setFilter('pending'); setSelectedTech(null); }}
                />
                <MetricCard 
                  label={userType === 'technician' ? `Requests Resolved` : `Resolved Requests`} 
                  value={(userType === 'technician' 
                    ? requests.filter(r => r.assignedTo === profile.name && (r.status === 'resolved' || r.status === 'waiting-billing')).length 
                    : requests.filter(r => r.requesterName === profile.name && (r.status === 'resolved' || r.status === 'waiting-billing')).length
                  ).toString()} 
                  trend="98% SLA Compliance"
                  trendIcon={<CheckCircle className="w-4 h-4" />}
                  color="tertiary"
                  active={filter === 'resolved'}
                  onClick={() => { setFilter('resolved'); setSelectedTech(null); }}
                />
              </section>

              {/* Bottom Grid */}
              <section className="space-y-12 items-start">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b-2 border-surface-container-highest pb-4">
                    <div className="flex items-center gap-6">
                      <h3 className="micro-label text-secondary whitespace-nowrap">
                        <span>{selectedTech ? `Requests for ${selectedTech}` : filter === 'all' ? (userType === 'technician' ? 'My Assigned Tickets' : 'Total Requests') : filter === 'resolved' ? (userType === 'technician' ? 'Resolved Missions' : 'Resolved Requests') : <span className="text-secondary tracking-widest">{filter === 'pending' ? 'Pending Requests' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Items`}</span>}</span>
                      </h3>
                    </div>
                    <div className="flex gap-4 items-center">
                      {userType !== 'technician' && (
                        <div className="flex bg-surface-container-highest p-1 rounded-none mr-2">
                          {(['day', 'week', 'month', 'year'] as const).map((period) => (
                            <button 
                              key={period}
                              onClick={() => setBillingPeriod(period)}
                              className={cn(
                                "px-3 py-1 micro-label transition-all uppercase tracking-widest flex items-center gap-1",
                                billingPeriod === period ? "bg-primary text-white shadow-lg font-bold" : "text-black font-black hover:bg-white/10"
                              )}
                            >
                              <span>{period.charAt(0)}</span>
                              <span className={cn(
                                "px-1 rounded-none text-[7px]",
                                billingPeriod === period ? "bg-white text-primary" : "bg-black text-white"
                              )}>
                                {getBillingDataForPeriod(period).length}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      <>
                        <span className="micro-label text-zinc-600 font-bold">All Nodes</span>
                      </>
                    </div>
                  </div>
                    <div className="flex flex-col gap-12">
                      {(filter === 'resolved' ? getBillingData() : filteredRequests).map(req => (
                        <div key={req.id} className="bg-surface border-2 border-surface-container-highest shadow-xl shadow-black/5 p-8 mb-12 space-y-8 relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -rotate-45 translate-x-16 -translate-y-16 group-hover:bg-primary/10 transition-colors pointer-events-none" />
                          <div className="space-y-6">
                            <RequestItem 
                              id={req.id} 
                              time={<span className="text-secondary">{req.time}</span>} 
                              title={req.title} 
                              requesterName={req.requesterName}
                              statusValue={req.status}
                              onStatusChange={(newStatus) => updateStatus(req.id, newStatus)}
                              status={
                                <span className={cn((req.status === 'pending' || req.status === 'waiting-billing') && "text-secondary")}>
                                  {req.status === 'pending' ? 'Awaiting Assignee' : 
                                   req.status === 'in-progress' ? 'In Progress' : 
                                   req.status === 'waiting-billing' ? 'Audit Pending' :
                                   'Resolved'}
                                </span>
                              }
                              color={req.status === 'resolved' ? 'primary' : 'secondary'}
                              assignedTo={req.assignedTo}
                              materialsUsed={req.materialsUsed}
                              diagnosis={req.diagnosis}
                              chargeAmount={req.chargeAmount}
                              hoursSpent={req.hoursSpent}
                              attachments={req.attachments}
                            />
                            {userType === 'user' && req.status === 'waiting-billing' && (
                              <div className="px-6 pt-4 border-t border-surface-container-highest flex gap-4">
                                <button 
                                  onClick={() => handleBillJob(req.id, 250)} // Standard bill amount or open a modal
                                  className="micro-label bg-primary text-white px-6 py-2 hover:brightness-110 transition-all font-bold shadow-lg shadow-primary/20"
                                >
                                  Process Invoice & Bill Job
                                </button>
                                <button 
                                  onClick={() => openPricingModal(req)}
                                  className="micro-label border-2 border-surface-container-highest text-zinc-600 px-6 py-2 hover:bg-surface-container-high transition-all font-bold"
                                >
                                  Review Job Details
                                </button>
                              </div>
                            )}
                            {req.status !== 'resolved' && (
                              <div className="px-6 space-y-4 pt-4 border-t border-surface-container-highest">
                                <label className="text-[10px] font-black uppercase tracking-widest text-secondary block">Comment</label>
                                <div className="flex gap-2">
                                  <input 
                                    value={followUpMsg[req.id] || ""}
                                    onChange={(e) => setFollowUpMsg({ ...followUpMsg, [req.id]: e.target.value })}
                                    className="flex-1 h-10 bg-surface-container-low border-2 border-surface-container-highest px-3 text-xs outline-none focus:border-primary rounded-none font-bold"
                                    placeholder={userType === 'technician' ? "Provide status update to user..." : "Ask a follow-up question..."}
                                  />
                                  <button 
                                    onClick={() => handleFollowUp(req.id)}
                                    className="px-4 bg-primary text-white micro-label font-bold uppercase transition-all hover:brightness-110 shadow-lg shadow-primary/10"
                                  >
                                    Send
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                          {userType === 'technician' && (
                            <div className="flex flex-col gap-4 px-6 pt-6 border-t-2 border-surface-container-highest">
                              <div className="flex items-center gap-4">
                              {req.status === 'pending' && (
                                <button 
                                  onClick={() => handleStartJob(req.id)}
                                  className="micro-label bg-primary text-white px-3 py-1 hover:brightness-110 transition-all font-bold"
                                >
                                  Mark In-Progress
                                </button>
                              )}
                              {req.status === 'in-progress' && (
                                <button 
                                  onClick={() => openPricingModal(req)}
                                  className="micro-label bg-secondary text-white px-3 py-1 hover:brightness-110 transition-all font-bold"
                                >
                                  Complete Job
                                </button>
                              )}
                              {req.status === 'waiting-billing' && (
                                <button 
                                  onClick={() => openPricingModal(req)}
                                  className="micro-label bg-surface-container-highest text-black font-black px-3 py-1 hover:bg-secondary hover:text-white transition-all font-bold"
                                >
                                  Edit Work Details
                                </button>
                              )}
                              {req.assignedBy && (
                                <span className="micro-label text-black font-black italic ml-auto">
                                  Assigned by: {req.assignedBy}
                                </span>
                              )}
                            </div>
                          </div>
                          )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {/* Bottom Nav - Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-surface flex justify-around items-center px-4 py-4 pb-safe border-t border-surface-container-highest print:hidden">
        {userType === 'technician' && (
          <MobileNavItem 
            icon={<LayoutDashboard className="w-6 h-6" />} 
            label="Center" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
          />
        )}
        {userType === 'user' && (
          <MobileNavItem 
            icon={<Ticket className="w-6 h-6" />} 
            label="My Requests" 
            active={activeTab === 'my-requests' || (userType === 'user' && activeTab === 'dashboard')} 
            onClick={() => setActiveTab('my-requests')}
          />
        )}
        {userType === 'technician' && (
          <>
            <MobileNavItem 
              icon={<BookOpen className="w-6 h-6" />} 
              label="Knowledge" 
              active={activeTab === 'knowledge-base'} 
              onClick={() => setActiveTab('knowledge-base')}
            />
            <MobileNavItem 
              icon={<ClipboardList className="w-6 h-6" />} 
              label="Reports" 
              active={activeTab === 'reports'} 
              onClick={() => setActiveTab('reports')}
            />
          </>
        )}
        <MobileNavItem 
          icon={<MessageSquare className="w-6 h-6" />} 
          label="Live Chat" 
          active={activeTab === 'live-chat'} 
          onClick={() => setActiveTab('live-chat')}
        />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
      "flex items-center gap-3 px-4 py-4 transition-all duration-300 w-full micro-label text-left group relative",
      active ? "bg-primary text-white font-bold translate-x-2" : "text-black font-black hover:text-primary hover:bg-white/5"
    )}>
      <div className={cn(
        "transition-colors",
        active ? "text-white" : "text-zinc-500 group-hover:text-primary"
      )}>
        {icon}
      </div>
      <span className="uppercase tracking-widest">{label}</span>
      {active && (
        <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
      )}
    </button>
  );
}

function MobileNavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
      "flex flex-col items-center justify-center px-3 py-1 active:translate-y-0.5 transition-all text-black font-black",
      active ? "text-primary" : "text-black hover:text-primary"
    )}>
      {icon}
      <span className="micro-label mt-1">{label}</span>
    </button>
  );
}

function MetricCard({ label, value, trend, trendIcon, color, active, onClick }: { label: string, value: string, trend: string, trendIcon: React.ReactNode, color: string, active?: boolean, onClick?: () => void }) {
  const colorClasses = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary"
  }[color as 'primary' | 'secondary' | 'tertiary'];

  return (
    <div 
      onClick={onClick}
      className={cn(
        "bg-surface-container-high p-8 transition-all cursor-pointer group",
        active ? "ring-2 ring-primary/20" : "hover:bg-surface-container-low"
      )}
    >
      <p className="micro-label text-black font-black mb-4">{label}</p>
      <h2 className={cn("text-6xl font-black tracking-tighter", colorClasses)}>{value}</h2>
      <div className="mt-6 flex items-center gap-2 micro-label">
        <div className={colorClasses}>{trendIcon}</div>
        <span className="text-black font-black">{trend}</span>
      </div>
    </div>
  );
}

interface TechCardProps {
  name: string;
  email: string;
  progress: number;
  count: string;
  color: string;
  active?: boolean;
  onClick?: () => void;
}

const TechCard: React.FC<TechCardProps> = ({ name, email, progress, count, color, active, onClick }) => {
  const colorClasses = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    tertiary: "bg-tertiary",
    zinc: "bg-zinc-400"
  }[color as 'primary' | 'secondary' | 'tertiary' | 'zinc'];

  return (
    <div 
      onClick={onClick}
      className={cn(
        "min-w-[260px] bg-surface-container-high p-6 transition-all cursor-pointer",
        active ? "ring-2 ring-primary/20" : "hover:bg-surface-container-low"
      )}
    >
      <div className="w-12 h-12 bg-surface-container-low flex items-center justify-center mb-4">
        <Wrench className="w-6 h-6 text-text-ink" />
      </div>
      <div>
        <p className="font-bold text-base text-text-ink uppercase tracking-tight">{name}</p>
        <p className="text-[10px] text-black font-black font-mono mt-1">{email}</p>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex-1 h-2 bg-surface-container-highest overflow-hidden">
            <div className={cn("h-full", colorClasses)} style={{ width: `${progress}%` }}></div>
          </div>
          <span className="micro-label text-black font-black">{count}</span>
        </div>
      </div>
    </div>
  );
}

interface RequestItemProps {
  id: string;
  time: React.ReactNode;
  title: string;
  status: React.ReactNode;
  statusValue?: 'pending' | 'in-progress' | 'waiting-billing' | 'resolved';
  onStatusChange?: (newStatus: 'pending' | 'in-progress' | 'waiting-billing' | 'resolved') => void;
  color: string;
  assignedTo?: string;
  materialsUsed?: string;
  diagnosis?: string;
  chargeAmount?: number;
  hoursSpent?: number;
  attachments?: { name: string; url: string; type: string }[];
  requesterName?: string;
}

const RequestItem: React.FC<RequestItemProps> = ({ id, time, title, status, statusValue, onStatusChange, color, assignedTo, materialsUsed, diagnosis, chargeAmount, hoursSpent, attachments, requesterName }) => {
  const borderClasses = {
    primary: "border-primary",
    secondary: "border-secondary",
    black: "border-black"
  }[color as 'primary' | 'secondary' | 'black'] || "border-black";

  const statusColor = "text-[#22c55e] font-black";

  const isPendingStatus = statusValue === 'pending' || status === 'Awaiting Assignee';

  return (
    <div className={cn("bg-surface-container-high p-6 flex items-center gap-8 group hover:bg-surface-container-highest transition-all", borderClasses)}>
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-sm font-black text-[#22c55e]">{id}</span>
          <span className="micro-label text-secondary font-black">{time}</span>
          {requesterName && <span className="micro-label text-zinc-500 font-black px-2 border-x border-zinc-200">User: {requesterName}</span>}
          {assignedTo && <span className="micro-label text-secondary font-bold">Tech: {assignedTo}</span>}
        </div>
        <p className="text-lg font-bold text-text-ink leading-tight">{title}</p>
        {materialsUsed && (
          <p className="text-xs text-black font-bold mt-2 italic">Materials: {materialsUsed}</p>
        )}
        {hoursSpent !== undefined && hoursSpent !== null && (
          <p className="text-xs text-primary font-black mt-1 uppercase tracking-widest">Time Invested: {hoursSpent} Hours</p>
        )}
        {diagnosis && (
          <div className="mt-4 p-4 bg-secondary/5 border-l-4 border-secondary">
            <p className="micro-label text-secondary font-bold mb-1">Technician Diagnosis:</p>
            <p className="text-sm text-black font-bold font-body leading-relaxed">{diagnosis}</p>
          </div>
        )}
        {attachments && attachments.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {attachments.map((file, idx) => (
              <a 
                key={idx} 
                href={file.url} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 bg-surface-container-high border border-surface-container-highest hover:border-primary transition-all group"
              >
                {file.type === 'image' ? (
                  <ImageIcon className="w-3 h-3 text-primary" />
                ) : (
                  <File className="w-3 h-3 text-secondary" />
                )}
                <span className="micro-label font-black text-zinc-800 group-hover:text-primary transition-colors">{file.name}</span>
                <Download className="w-3 h-3 text-zinc-300 group-hover:text-primary ml-1" />
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right hidden md:block">
          {onStatusChange && statusValue ? (
            <div className="relative group/status flex items-center justify-end">
              <select 
                value={statusValue}
                onChange={(e) => onStatusChange(e.target.value as any)}
                className={cn("appearance-none bg-transparent micro-label font-black mt-1 outline-none cursor-pointer pr-5 text-right", statusColor)}
              >
                <option value="pending">Awaiting Assignee</option>
                <option value="in-progress">In Progress</option>
                <option value="waiting-billing">Audit Pending</option>
                <option value="resolved">Resolved</option>
              </select>
              <ChevronDown className="w-3 h-3 absolute right-0 pointer-events-none text-zinc-400 group-hover/status:text-primary transition-colors" />
            </div>
          ) : (
            <p className={cn("micro-label font-black mt-1", statusColor)}>{status}</p>
          )}
          {chargeAmount !== undefined && (
            <p className="text-sm font-mono font-bold text-secondary mt-1">${chargeAmount.toFixed(2)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
