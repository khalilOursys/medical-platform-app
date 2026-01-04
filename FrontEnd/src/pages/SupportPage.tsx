import { useState } from 'react';
import { Search, HelpCircle, MessageSquare, FileText, Mail, Phone, ExternalLink } from 'lucide-react';

// NOTE: Since we are not using an environment that includes shadcn/ui components,
// I am replacing the shadcn/ui imports with simple, functional mock components
// that use Tailwind CSS to retain the original look and feel.

// --- Mock Component Replacements for shadcn/ui ---

const Card = ({ children, className = "" }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 ${className}`}>
        {children}
    </div>
);

const CardHeader = ({ children, className = "" }) => (
    <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>
        {children}
    </div>
);

const CardTitle = ({ children, className = "" }) => (
    <h2 className={`text-2xl font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100 ${className}`}>
        {children}
    </h2>
);

const CardDescription = ({ children, className = "" }) => (
    <p className={`text-sm text-gray-600 dark:text-gray-400 ${className}`}>
        {children}
    </p>
);

const CardContent = ({ children, className = "" }) => (
    <div className={`p-6 pt-0 ${className}`}>
        {children}
    </div>
);

const Button = ({ children, onClick, variant = "default", className = "", type = "button" }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
        default: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
        outline: "border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300",
        secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseClasses} px-4 py-2 text-sm ${variantClasses[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

const Input = ({ value, onChange, placeholder = "", className = "" }) => (
    <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`flex h-10 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${className}`}
    />
);

const Textarea = ({ value, onChange, placeholder = "", className = "" }) => (
    <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={4}
        className={`flex w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${className}`}
    />
);

const Select = ({ value, onChange, children }) => (
    <select
        value={value}
        onChange={onChange}
        className="flex h-10 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
    >
        {children}
    </select>
);

const SelectTrigger = ({ children }) => <>{children}</>;
const SelectValue = ({ children }) => <>{children}</>;
const SelectContent = ({ children }) => <>{children}</>;
const SelectItem = ({ value, children }) => <option value={value}>{children}</option>;

const Tabs = ({ defaultValue, children, className = "" }) => (
    <div className={className}>{children}</div>
);
const TabsList = ({ children, className = "" }) => (
    <div className={`inline-flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 p-1 mb-6 ${className}`}>
        {children}
    </div>
);
const TabsTrigger = ({ value, children, className = "", activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(value)}
        className={`px-4 py-2.5 text-sm font-medium transition-all rounded-md ${activeTab === value
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            } ${className}`}
    >
        {children}
    </button>
);
const TabsContent = ({ value, children, activeTab }) => (
    activeTab === value ? <div>{children}</div> : null
);

const Accordion = ({ children, className = "" }) => <div className={className}>{children}</div>;
const AccordionItem = ({ value, children, className = "", openItem, setOpenItem }) => {
    const isOpen = openItem === value;
    return (
        <div className={`border-b border-gray-200 dark:border-gray-700 ${className}`}>
            {children.map(child =>
                child.type.name === 'AccordionTrigger'
                    ? { ...child, props: { ...child.props, isOpen, onClick: () => setOpenItem(isOpen ? null : value) } }
                    : child.type.name === 'AccordionContent'
                        ? { ...child, props: { ...child.props, isOpen } }
                        : child
            )}
        </div>
    );
};
const AccordionTrigger = ({ children, isOpen, onClick }) => (
    <button
        className="flex flex-1 items-center justify-between py-4 font-medium transition-all [&[data-state=open]>svg]:rotate-180 w-full text-left"
        onClick={onClick}
    >
        {children}
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
    </button>
);
const AccordionContent = ({ children, isOpen }) => (
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pt-0 pb-4' : 'max-h-0 opacity-0'}`}>
        <div className="text-sm text-gray-700 dark:text-gray-300">{children}</div>
    </div>
);

const Badge = ({ children, className = "" }) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 ${className}`}>
        {children}
    </span>
);

const ChevronDown = ({ className = "" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
);


// --- Main Component ---

const SupportPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [ticketSubject, setTicketSubject] = useState('');
    const [ticketDescription, setTicketDescription] = useState('');
    const [activeTab, setActiveTab] = useState('faq');
    const [openAccordionItem, setOpenAccordionItem] = useState(null);

    const faqs = [
        {
            category: 'Account & Profile',
            questions: [
                {
                    question: 'How do I update my profile information?',
                    answer: 'Go to your Profile page by clicking "My Account" in the sidebar. Each section has an "Edit" button that allows you to modify your information. Remember to save your changes!'
                },
                {
                    question: 'How do I change my password?',
                    answer: 'Navigate to Settings > Security and click "Change Password". You\'ll need your current password to set a new one.'
                },
            ]
        },
        {
            category: 'Learning Paths & Courses',
            questions: [
                {
                    question: 'Can I change my AI-generated learning goal?',
                    answer: 'Yes! While the AI provides a great starting point, you can edit milestones, add/remove courses, or change the deadline directly on your Learning Path page.'
                },
                {
                    question: 'How do I earn CME credits?',
                    answer: 'CME credits are automatically applied to your profile once you complete a course and pass the final assessment. Your certificate will be available in your Transcript.'
                },
            ]
        },
        {
            category: 'Technical Issues',
            questions: [
                {
                    question: 'The video player is not loading.',
                    answer: 'Please try clearing your browser cache and cookies. If the issue persists, try a different browser (Chrome, Firefox, or Safari are recommended). If that fails, please submit a support ticket.'
                },
            ]
        },
    ];

    const filteredFaqs = faqs
        .map(cat => ({
            ...cat,
            questions: cat.questions.filter(q =>
                q.question.toLowerCase().includes(searchQuery.toLowerCase())
            )
        }))
        .filter(cat => cat.questions.length > 0)
        .filter(cat => !selectedCategory || cat.category === selectedCategory);

    const categories = Array.from(new Set(faqs.flatMap(faq => faq.category)));

    const handleTicketSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send data to a backend service.
        console.log("Submitting ticket:", { ticketSubject, selectedCategory, ticketDescription });

        // Since we cannot use alert(), we'll simulate a successful message via console.
        console.log("Your support ticket has been submitted successfully!");

        // Reset form
        setTicketSubject('');
        setTicketDescription('');
        setSelectedCategory('');
        setActiveTab('faq'); // Redirect to FAQ after submission
    };

    return (
        // Fix applied here: Use flex-1 for height, add w-full padding wrapper, and max-w-6xl mx-auto for centering.
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
            <div className="w-full px-6 py-6">
                <div className="max-w-6xl mx-auto">

                    <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
                        Help & Support Center
                    </h1>

                    <div className="flex flex-col md:flex-row gap-8">
                        {/* Left Column - Search and Contact Form */}
                        <Card className="flex-1">
                            <Tabs defaultValue="faq" activeTab={activeTab} className="p-4 sm:p-6">
                                <TabsList activeTab={activeTab} setActiveTab={setActiveTab}>
                                    <TabsTrigger value="faq" activeTab={activeTab} setActiveTab={setActiveTab}>
                                        <HelpCircle className="w-4 h-4 mr-2" /> FAQ
                                    </TabsTrigger>
                                    <TabsTrigger value="ticket" activeTab={activeTab} setActiveTab={setActiveTab}>
                                        <MessageSquare className="w-4 h-4 mr-2" /> Submit a Ticket
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="faq" activeTab={activeTab}>
                                    <CardTitle className="text-xl mb-4 pt-0">
                                        Find Answers Fast
                                    </CardTitle>
                                    <div className="relative mb-6">
                                        <Input
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Search for account, course, or technical help..."
                                            className="pl-10"
                                        />
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    </div>

                                    {filteredFaqs.length > 0 ? (
                                        <div className="space-y-4">
                                            {filteredFaqs.map((category, index) => (
                                                <div key={index}>
                                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                                        {category.category}
                                                    </h3>
                                                    <Accordion openItem={openAccordionItem} setOpenItem={setOpenAccordionItem}>
                                                        {category.questions.map((item, qIndex) => (
                                                            <AccordionItem key={qIndex} value={`q-${index}-${qIndex}`} openItem={openAccordionItem} setOpenItem={setOpenAccordionItem}>
                                                                <AccordionTrigger>
                                                                    {item.question}
                                                                </AccordionTrigger>
                                                                <AccordionContent>
                                                                    {item.answer}
                                                                </AccordionContent>
                                                            </AccordionItem>
                                                        ))}
                                                    </Accordion>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                                            No matching FAQs found for "{searchQuery}". Try submitting a ticket!
                                        </div>
                                    )}
                                </TabsContent>

                                <TabsContent value="ticket" activeTab={activeTab}>
                                    <CardTitle className="text-xl mb-2 pt-0">
                                        Open a New Support Ticket
                                    </CardTitle>
                                    <CardDescription className="mb-6">
                                        Please provide details about your issue. We aim to respond within 24 hours.
                                    </CardDescription>
                                    <form onSubmit={handleTicketSubmit} className="space-y-4">
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block" htmlFor="ticket-subject">Subject</label>
                                            <Input
                                                id="ticket-subject"
                                                value={ticketSubject}
                                                onChange={(e) => setTicketSubject(e.target.value)}
                                                placeholder="A brief summary of the issue"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block" htmlFor="ticket-category">Category</label>
                                            <Select
                                                value={selectedCategory}
                                                onChange={(e) => setSelectedCategory(e.target.value)}
                                                required
                                            >
                                                <SelectItem value="">Select a category</SelectItem>
                                                {categories.map(cat => (
                                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                                ))}
                                                <SelectItem value="Other">Other</SelectItem>
                                            </Select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block" htmlFor="ticket-description">Description</label>
                                            <Textarea
                                                id="ticket-description"
                                                value={ticketDescription}
                                                onChange={(e) => setTicketDescription(e.target.value)}
                                                placeholder="Describe your issue in detail, including steps to reproduce, if applicable."
                                                required
                                            />
                                        </div>
                                        <Button type="submit" className="w-full mt-4">
                                            Submit Ticket
                                        </Button>
                                    </form>
                                </TabsContent>
                            </Tabs>
                        </Card>

                        {/* Right Column - Contact Options */}
                        <div className="md:w-1/3 space-y-8">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-xl">Quick Contact</CardTitle>
                                    <CardDescription>Need to reach us immediately?</CardDescription>
                                </CardHeader>
                                <CardContent className="grid grid-cols-1 gap-6">
                                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                        <Mail className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                                        <h3 className="font-medium mb-1 text-gray-900 dark:text-gray-100">Email Support</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                            Get help via email
                                        </p>
                                        <a href="mailto:support@elearn.com" className="text-blue-600 hover:underline text-sm">
                                            support@elearn.com
                                        </a>
                                    </div>

                                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                        <Phone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                                        <h3 className="font-medium mb-1 text-gray-900 dark:text-gray-100">Phone Support</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                            Mon-Fri, 9AM-6PM EST
                                        </p>
                                        <a href="tel:+1234567890" className="text-blue-600 hover:underline text-sm">
                                            +216 94 194 838
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-xl">Resources</CardTitle>
                                    <CardDescription>Self-help and documentation</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                                        <FileText className="w-5 h-5 text-green-600 mr-3 shrink-0" />
                                        <div>
                                            <h4 className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 text-gray-900 dark:text-gray-100">User Guides & Manuals</h4>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Detailed instructions on app features.</p>
                                        </div>
                                        <ExternalLink className="w-4 h-4 ml-auto text-gray-400 group-hover:text-blue-600" />
                                    </a>
                                    <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                                        <Trophy className="w-5 h-5 text-yellow-600 mr-3 shrink-0" />
                                        <div>
                                            <h4 className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 text-gray-900 dark:text-gray-100">CME Certification Help</h4>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Troubleshoot your credit retrieval.</p>
                                        </div>
                                        <ExternalLink className="w-4 h-4 ml-auto text-gray-400 group-hover:text-blue-600" />
                                    </a>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Mock Trophy Icon since it was missing but used in the mock code
const Trophy = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trophy">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M12 15V9" />
        <path d="M12 22v-3" />
        <path d="M8 22h8" />
        <path d="M12 19H8.5a2.5 2.5 0 0 1-2-4V9a6 6 0 0 1 12 0v6a2.5 2.5 0 0 1-2 4H12z" />
    </svg>
);

export default SupportPage;
