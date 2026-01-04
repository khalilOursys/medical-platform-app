import { useState, useMemo, useEffect } from "react";
import { Mail, Lock, User, PlusCircle, Building, DollarSign, Eye, EyeOff, CheckCircle, ChevronLeft, ChevronRight, Briefcase, GraduationCap, Hospital, Globe, Phone, Tag, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- Mock Component Replacements (Assurez-vous que ces composants sont définis ou importés) ---
const Card = ({ children, className = "" }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-lg ${className}`}>
        {children}
    </div>
);

const CardHeader = ({ children, className = "" }) => (
    <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>
        {children}
    </div>
);

const CardTitle = ({ children, className = "" }) => (
    <h2 className={`text-3xl font-bold leading-none tracking-tight text-gray-900 dark:text-gray-100 ${className}`}>
        {children}
    </h2>
);

const CardContent = ({ children, className = "" }) => (
    <div className={`p-6 pt-0 ${className}`}>
        {children}
    </div>
);

const Label = ({ htmlFor, children, className = "" }) => (
    <label htmlFor={htmlFor} className={`text-sm font-medium leading-none text-gray-700 dark:text-gray-300 ${className}`}>
        {children}
    </label>
);

const Input = ({ value, onChange, placeholder = "", className = "", type = "text", required = false, id, disabled = false }) => {
    const handlePaste = (e) => {
        if (type === "password") {
            e.preventDefault();
            console.error("Copy/Paste is not allowed for password fields.");
            if (typeof toast !== 'undefined' && toast.error) {
                toast.error("Copy/Paste is not allowed for password fields.");
            }
        }
    };

    return (
        <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            onPaste={handlePaste}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            className={`flex h-10 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        />
    );
};

const Button = ({ children, onClick, variant = "default", className = "", type = "button", disabled = false, icon: Icon }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
        default: "bg-blue-600 text-white hover:bg-blue-700",
        secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600",
        outline: "border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300",
        link: "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium underline-offset-4 hover:underline h-auto p-0"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} px-4 py-2.5 text-sm ${variantClasses[variant]} ${className}`}
        >
            {Icon && <Icon className="w-4 h-4 mr-2" />}
            {children}
        </button>
    );
};

const Select = ({ value, onChange, children, id, required = false, disabled = false, className = "" }) => (
    <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`flex h-10 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
        {children}
    </select>
);

// Composant réutilisable pour le champ de numéro de téléphone
const PhoneNumberInput = ({ phoneCode, phoneNumberBase, onCodeChange, onNumberChange, required = false, id }) => {
    // Liste mise à jour avec les drapeaux
    const PHONE_CODES = [
        { code: '+216', name: 'Tunisia', flag: '🇹🇳' },
        { code: '+33', name: 'France', flag: '🇫🇷' },
        { code: '+1', name: 'USA/Canada', flag: '🇺🇸' },
        { code: '+44', name: 'UK', flag: '🇬🇧' },
        { code: '+966', name: 'Saudi Arabia', flag: '🇸🇦' },
        { code: '+971', name: 'UAE', flag: '🇦🇪' },
        { code: '+49', name: 'Germany', flag: '🇩🇪' },
        { code: '+213', name: 'Algeria', flag: '🇩🇿' },
        { code: '+212', name: 'Morocco', flag: '🇲🇦' },
    ];

    return (
        <div className="flex space-x-2">
            {/* MODIFICATION ICI: Ajustement des classes pour plus d'espace */}
            <Select
                id={`${id}Code`}
                value={phoneCode}
                onChange={onCodeChange}
                required={required}
                // Classes ajustées: w-1/4 reste, mais min/max-width ajusté et padding droit réduit
                className="w-1/4 min-w-[80px] max-w-[90px] flex-grow-0 pr-1 text-center"
            >
                {PHONE_CODES.map((country) => (
                    // On utilise le drapeau et le code dans l'option
                    <option key={country.code} value={country.code}>
                        {country.flag} {country.code}
                    </option>
                ))}
            </Select>
            <Input
                id={`${id}Base`}
                type="tel"
                value={phoneNumberBase}
                onChange={onNumberChange}
                placeholder="Ex: 58 123 456"
                required={required}
                className="w-3/4"
            />
        </div>
    );
};


// --- Mock Toast (for feedback) ---
const toast = {
    success: (message) => console.log(`SUCCESS: ${message}`),
    error: (message) => console.log(`ERROR: ${message}`)
};

// --- User Types and Initial State ---

const USER_TYPES = {
    INDIVIDUAL: 'INDIVIDUAL', // Type 1: Doctor / Student
    INSTITUTION: 'INSTITUTION', // Type 2: University / Council / Organization
    COMMERCIAL: 'COMMERCIAL', // Type 3: Commercial Brand
};

const initialFormData = {
    // Step 1
    email: "",
    password: "",
    confirmPassword: "",
    userType: "",

    // Shared Fields (Used by Type 1, Type 2-Representative, and Type 3)
    firstName: "",
    lastName: "",
    birthDate: "",
    gender: "",
    contactRole: "",

    // NOUVEAU: Stockage du numéro de téléphone
    phoneCode: "+216", // Default to Tunisia
    phoneNumberBase: "",

    // Type 1: Individual Specific
    individualType: "",
    specialty: "",
    workingPlace: "",
    affiliation: "",
    sirenNumber: "",

    // Location Fields (used by Institution and Student)
    country: "",
    city: "",

    // Type 2: Institution Specific (used for institution details, NOT representative)
    institutionType: "",
    officialName: "",
    websiteUrl: "",
    officialPhone: "", // NOTE: This field is for the institution's official phone, not the representative's mobile.

    // Type 3: Commercial Specific
    companyName: "",
    industry: "",
    billingContactName: "",
    taxId: "",
};


// --- Mock Data for Filtering ---

const MOCK_COUNTRIES = ['Tunisia', 'France', 'USA'];

const MOCK_CITIES = {
    Tunisia: ['Sousse', 'Tunis', 'Sfax'],
    France: ['Paris', 'Lyon', 'Marseille'],
    USA: ['Boston', 'New York', 'Los Angeles'],
};

// Institution data: {id, type, name, country, city, isNew}
const MOCK_INSTITUTIONS = [
    { id: 2, type: 'University', name: 'University of Sousse', country: 'Tunisia', city: 'Sousse', isNew: false },
    { id: 3, type: 'University', name: 'Sorbonne University', country: 'France', city: 'Paris', isNew: false },
    { id: 1, type: 'University', name: 'Harvard University', country: 'USA', city: 'Boston', isNew: false },
];


// --- Main Component ---

export default function SignUpPage() {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState(initialFormData);
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [verificationCode, setVerificationCode] = useState("");
    const [isSendingCode, setIsSendingCode] = useState(false);

    const [isNewInstitution, setIsNewInstitution] = useState(false);
    const [tempInstitutionName, setTempInstitutionName] = useState("");

    const updateField = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Fonction utilitaire pour obtenir le numéro complet
    const getFullPhoneNumber = () => `${formData.phoneCode} ${formData.phoneNumberBase}`;

    // Réinitialiser les données de localisation et d'institution si le type change
    useEffect(() => {
        if (formData.userType !== USER_TYPES.INSTITUTION && formData.userType !== USER_TYPES.INDIVIDUAL) {
            // Reset location data if the user is not an institution or an individual (student needs it)
            updateField('country', '');
            updateField('city', '');
        }
        if (formData.userType !== USER_TYPES.INSTITUTION) {
            // Reset institution specific fields
            updateField('officialName', '');
            setIsNewInstitution(false);
        }
        // Reset shared fields that might not be needed in the next step
        if (formData.userType === USER_TYPES.COMMERCIAL) {
            updateField('firstName', '');
            updateField('lastName', '');
            updateField('birthDate', '');
            updateField('gender', '');
            updateField('contactRole', '');
            // We keep phoneCode and phoneNumberBase as they are required contact details for Commercial too
        }

    }, [formData.userType]);


    const handleStep1Submit = (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password || !formData.confirmPassword || !formData.userType) {
            toast.error("Please complete all required fields for Step 1.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match. Please check and re-enter.");
            return;
        }

        console.log(`Sending verification code to: ${formData.email}`);
        toast.success(`Verification code sent to ${formData.email}!`);
        setStep(3);
    };

    const handleVerificationSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (verificationCode.length === 0) {
            setIsSubmitting(false);
            toast.error("Please enter a code to continue.");
            return;
        }

        setTimeout(() => {
            setIsSubmitting(false);
            toast.success("Verification step bypassed. Proceeding to Profile Details.");
            // Type 2 va à l'étape de sélection d'institution (Step 2)
            // Type 1 et 3 vont à l'étape des détails du profil (Step 2)
            setStep(2);

        }, 500);
    };

    const resendVerificationCode = () => {
        setIsSendingCode(true);
        console.log(`Resending verification code to: ${formData.email}`);

        setTimeout(() => {
            setIsSendingCode(false);
            toast.success("New verification code sent!");
        }, 1500);
    };

    // Tous les chemins d'inscription (Type 1, Type 3, ou Type 2/Step 5) se terminent ici
    const handleSignUp = (e) => {
        e.preventDefault();

        // Validation pour s'assurer que le numéro de téléphone est complet pour les Type 1, 3 et Représentant Type 2
        if (!formData.phoneCode || !formData.phoneNumberBase || formData.phoneNumberBase.length < 5) {
            toast.error("Please provide a valid Contact Phone Number.");
            return;
        }


        setIsSubmitting(true);

        console.log("Submitting Sign Up Data:", { ...formData, fullPhoneNumber: getFullPhoneNumber() });

        setTimeout(() => {
            setIsSubmitting(false);
            // REDIRECTION VERS L'ÉTAPE 7 (SUCCESS)
            setStep(7);
        }, 1500);
    };

    // Logique de soumission pour l'institution (Type 2, Étape 3)
    const handleInstitutionNext = (e) => {
        e.preventDefault();

        if (isNewInstitution) {
            if (!tempInstitutionName || !formData.websiteUrl || !formData.officialPhone) {
                toast.error("Please complete all required fields to add the new institution.");
                return;
            }
            updateField('officialName', tempInstitutionName);
        } else if (!formData.officialName) {
            toast.error("Please select an existing institution or choose to add a new one.");
            return;
        }

        // Redirection vers l'Étape 5 (Détails du Représentant)
        setStep(5);
    };

    // --- Type 2 Filtering Logic ---
    const filteredInstitutions = useMemo(() => {
        const selectedType = formData.institutionType;
        const selectedCountry = formData.country;
        const selectedCity = formData.city;

        if (!selectedType || !selectedCountry || !selectedCity) {
            return [];
        }

        return MOCK_INSTITUTIONS.filter(inst =>
            inst.type === selectedType &&
            inst.country === selectedCountry &&
            inst.city === selectedCity &&
            inst.isNew === false
        );
    }, [formData.institutionType, formData.country, formData.city]);

    const handleInstitutionSelection = (e) => {
        const selectedName = e.target.value;
        updateField('officialName', selectedName);
        setIsNewInstitution(selectedName === "NEW_INSTITUTION");
    };


    // --- Conditional Form Fields (Memoized for rendering) ---
    const ConditionalFields = useMemo(() => {
        if (!formData.userType) return null;

        switch (formData.userType) {
            case USER_TYPES.INDIVIDUAL:
                return (
                    <form onSubmit={handleSignUp} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2 space-y-1">
                                <Label htmlFor="individualType">I am a...</Label>
                                <Select
                                    id="individualType"
                                    value={formData.individualType}
                                    onChange={(e) => {
                                        updateField('individualType', e.target.value);
                                        updateField('country', '');
                                        updateField('city', '');
                                        updateField('affiliation', '');
                                    }}
                                    required
                                >
                                    <option value="">Select Role</option>
                                    <option value="Doctor">Doctor</option>
                                    <option value="Student">Student</option>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input id="firstName" value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} required />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="birthDate">Date of Birth</Label>
                                <Input
                                    id="birthDate"
                                    type="date"
                                    value={formData.birthDate}
                                    onChange={(e) => updateField('birthDate', e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="gender">Gender</Label>
                                <Select
                                    id="gender"
                                    value={formData.gender}
                                    onChange={(e) => updateField('gender', e.target.value)}
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </Select>
                            </div>

                            {/* MODIFIÉ: Champ Contact Phone Number pour Type 1 */}
                            <div className="col-span-2 space-y-1">
                                <Label htmlFor="phoneNumber">Contact Phone Number (for WhatsApp validation)</Label>
                                <PhoneNumberInput
                                    id="phoneNumber"
                                    phoneCode={formData.phoneCode}
                                    phoneNumberBase={formData.phoneNumberBase}
                                    onCodeChange={(e) => updateField('phoneCode', e.target.value)}
                                    onNumberChange={(e) => updateField('phoneNumberBase', e.target.value)}
                                    required
                                />
                            </div>
                            {/* FIN MODIFICATION */}

                            {formData.individualType === 'Doctor' && (
                                <>
                                    <div className="col-span-2 space-y-1">
                                        <Label htmlFor="specialty">Medical Specialty</Label>
                                        <Input id="specialty" value={formData.specialty} onChange={(e) => updateField('specialty', e.target.value)} placeholder="e.g., Cardiology, Surgery" required />
                                    </div>
                                    <div className="col-span-2 space-y-1">
                                        <Label htmlFor="workingPlace">Working Place</Label>
                                        <Select
                                            id="workingPlace"
                                            value={formData.workingPlace}
                                            onChange={(e) => updateField('workingPlace', e.target.value)}
                                            required
                                        >
                                            <option value="">Select Location</option>
                                            <option value="University">University</option>
                                            <option value="Private cabinet">Private cabinet</option>
                                            <option value="Clinic">Clinic</option>
                                            <option value="Hospital">Hospital</option>
                                        </Select>
                                    </div>
                                    <div className="col-span-2 space-y-1">
                                        <Label htmlFor="sirenNumber">SIREN Number (9 digits)</Label>
                                        <Input
                                            id="sirenNumber"
                                            type="text"
                                            value={formData.sirenNumber}
                                            onChange={(e) => updateField('sirenNumber', e.target.value)}
                                            placeholder="000 000 000"
                                            required
                                        />
                                    </div>
                                </>
                            )}
                            {formData.individualType === 'Student' && (
                                <>
                                    <div className="col-span-2 space-y-1">
                                        <Label htmlFor="specialty">Field of Study</Label>
                                        <Input id="specialty" value={formData.specialty} onChange={(e) => updateField('specialty', e.target.value)} placeholder="e.g., Medicine, Public Health" required />
                                    </div>

                                    <div className="space-y-1">
                                        <Label htmlFor="country">Country</Label>
                                        <Select
                                            id="country"
                                            value={formData.country}
                                            onChange={(e) => {
                                                updateField('country', e.target.value);
                                                updateField('city', ''); // Reset city and affiliation when country changes
                                                updateField('affiliation', '');
                                            }}
                                            required
                                        >
                                            <option value="">Select Country</option>
                                            {MOCK_COUNTRIES.map(country => (
                                                <option key={country} value={country}>{country}</option>
                                            ))}
                                        </Select>
                                    </div>

                                    <div className="space-y-1">
                                        <Label htmlFor="city">City</Label>
                                        <Select
                                            id="city"
                                            value={formData.city}
                                            onChange={(e) => {
                                                updateField('city', e.target.value);
                                                updateField('affiliation', ''); // Reset affiliation when city changes
                                            }}
                                            required
                                            disabled={!formData.country}
                                        >
                                            <option value="">Select City</option>
                                            {formData.country && MOCK_CITIES[formData.country]?.map(city => (
                                                <option key={city} value={city}>{city}</option>
                                            ))}
                                        </Select>
                                    </div>
                                    <div className="col-span-2 space-y-1">
                                        <Label htmlFor="affiliation">University / Affiliation</Label>
                                        <Input
                                            id="affiliation"
                                            value={formData.affiliation}
                                            onChange={(e) => updateField('affiliation', e.target.value)}
                                            placeholder="Type your University or Affiliation"
                                            disabled={!formData.country || !formData.city} // Disabled until Country/City are selected
                                            required
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="flex justify-between gap-4 mt-6">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => setStep(3)}
                                icon={ChevronLeft}
                                className="flex-1"
                            >
                                Back
                            </Button>
                            <button type="submit" className="flex-1" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Submit Registration"}
                            </button>
                        </div>
                    </form>
                );

            case USER_TYPES.INSTITUTION:
                return (
                    // FORMULAIRE DE FILTRAGE ET SÉLECTION DE L'INSTITUTION (TYPE 2, Étape 2)
                    <form onSubmit={handleInstitutionNext} className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="institutionType">Institution Type</Label>
                            <Select
                                id="institutionType"
                                value={formData.institutionType}
                                onChange={(e) => updateField('institutionType', e.target.value)}
                                required
                            >
                                <option value="">Select Type</option>
                                <option value="University">University</option>
                                <option value="National Council">National Council (Le Conseil National)</option>
                                <option value="Organization">Organization</option>
                            </Select>
                        </div>

                        {/* Filtres de Localisation */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label htmlFor="country">Country</Label>
                                <Select
                                    id="country"
                                    value={formData.country}
                                    onChange={(e) => {
                                        updateField('country', e.target.value);
                                        updateField('city', '');
                                        updateField('officialName', '');
                                        setIsNewInstitution(false);
                                    }}
                                    required
                                >
                                    <option value="">Select Country</option>
                                    {MOCK_COUNTRIES.map(country => (
                                        <option key={country} value={country}>{country}</option>
                                    ))}
                                </Select>
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="city">City</Label>
                                <Select
                                    id="city"
                                    value={formData.city}
                                    onChange={(e) => {
                                        updateField('city', e.target.value);
                                        updateField('officialName', '');
                                        setIsNewInstitution(false);
                                    }}
                                    required
                                    disabled={!formData.country}
                                >
                                    <option value="">Select City</option>
                                    {formData.country && MOCK_CITIES[formData.country]?.map(city => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </Select>
                            </div>
                        </div>

                        {/* Sélecteur d'Institution (Liste filtrée) */}
                        {formData.institutionType && formData.country && formData.city && (
                            <div className="space-y-1 border-t pt-4 mt-4">
                                <Label htmlFor="officialName">Select Institution / Branch</Label>
                                <Select
                                    id="officialName"
                                    value={isNewInstitution ? "NEW_INSTITUTION" : formData.officialName}
                                    onChange={handleInstitutionSelection}
                                    required
                                >
                                    <option value="">-- Select or Add New --</option>
                                    {filteredInstitutions.map(inst => (
                                        <option key={inst.id} value={inst.name}>{inst.name} ({inst.city})</option>
                                    ))}
                                    <option value="NEW_INSTITUTION" className="font-semibold text-blue-600">
                                        + Add New Institution / Branch
                                    </option>
                                </Select>
                            </div>
                        )}

                        {/* Champs d'Ajout d'Institution (si NEW_INSTITUTION est sélectionné) */}
                        {isNewInstitution && (
                            <div className="border-t pt-4 mt-4 space-y-4">
                                <p className="text-sm text-red-500">
                                    Please provide details to add this new **{formData.institutionType}** branch in {formData.city}, {formData.country}.
                                </p>

                                <div className="space-y-1">
                                    <Label htmlFor="tempName">Institution Name (e.g., Sorbonne - New York)</Label>
                                    <Input id="tempName" value={tempInstitutionName} onChange={(e) => setTempInstitutionName(e.target.value)} required />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="websiteUrl">Official Website URL</Label>
                                    <Input id="websiteUrl" type="url" value={formData.websiteUrl} onChange={(e) => updateField('websiteUrl', e.target.value)} placeholder="https://" required />
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="officialPhone">Official Phone</Label>
                                    <Input id="officialPhone" type="tel" value={formData.officialPhone} onChange={(e) => updateField('officialPhone', e.target.value)} required />
                                </div>
                            </div>
                        )}

                        {/* Bouton de Navigation */}
                        <div className="flex justify-between gap-4 mt-6">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => setStep(3)}
                                icon={ChevronLeft}
                                className="flex-1"
                            >
                                Back
                            </Button>
                            <button
                                type="submit"
                                className="flex-1"
                                icon={ChevronRight}
                                disabled={!formData.officialName && !isNewInstitution}
                            >
                                Next: Representative Profile
                            </button>
                        </div>
                    </form>
                );

            case USER_TYPES.COMMERCIAL:
                return (
                    <form onSubmit={handleSignUp} className="space-y-6">
                        <div className="space-y-1">
                            <Label htmlFor="companyName">Commercial Brand Name</Label>
                            <Input id="companyName" value={formData.companyName} onChange={(e) => updateField('companyName', e.target.value)} required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label htmlFor="industry">Industry</Label>
                                <Input id="industry" value={formData.industry} onChange={(e) => updateField('industry', e.target.value)} placeholder="e.g., Pharma, Health Tech" required />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="websiteUrl">Website URL</Label>
                                <Input id="websiteUrl" type="url" value={formData.websiteUrl} onChange={(e) => updateField('websiteUrl', e.target.value)} placeholder="https://" required />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="billingContactName">Billing Contact Name</Label>
                            <Input id="billingContactName" value={formData.billingContactName} onChange={(e) => updateField('billingContactName', e.target.value)} required />
                        </div>
                        {/* MODIFIÉ: Champ Contact Phone Number pour Type 3 */}
                        <div className="space-y-1">
                            <Label htmlFor="phoneNumber">Contact Phone Number (for WhatsApp validation)</Label>
                            <PhoneNumberInput
                                id="phoneNumber"
                                phoneCode={formData.phoneCode}
                                phoneNumberBase={formData.phoneNumberBase}
                                onCodeChange={(e) => updateField('phoneCode', e.target.value)}
                                onNumberChange={(e) => updateField('phoneNumberBase', e.target.value)}
                                required
                            />
                        </div>
                        {/* FIN MODIFICATION */}
                        <div className="space-y-1">
                            <Label htmlFor="taxId">Tax ID / VAT Number (Optional)</Label>
                            <Input id="taxId" value={formData.taxId} onChange={(e) => updateField('taxId', e.target.value)} />
                        </div>

                        <div className="flex justify-between gap-4 mt-6">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => setStep(3)}
                                icon={ChevronLeft}
                                className="flex-1"
                            >
                                Back
                            </Button>
                            <button type="submit" className="flex-1" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Submit Registration"}
                            </button>
                        </div>
                    </form>
                );

            default:
                return null;
        }
    }, [formData, updateField, isSubmitting, isNewInstitution, tempInstitutionName, filteredInstitutions, handleSignUp, handleInstitutionNext]);


    // --- Render Logic ---

    const renderStep1 = () => (
        <form onSubmit={handleStep1Submit} className="space-y-6">
            <div className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="yourname@example.com"
                            required
                            className="pl-10"
                        />
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                </div>

                <div className="space-y-1">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => updateField('password', e.target.value)}
                            placeholder="Min 8 characters"
                            required
                            className="pl-10 pr-10"
                        />
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                            {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </div>

                <div className="space-y-1">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                        <Input
                            id="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={(e) => updateField('confirmPassword', e.target.value)}
                            placeholder="Re-enter your password"
                            required
                            className="pl-10"
                        />
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <label>Account Type</label>
                <div className="grid grid-cols-3 gap-2">
                    <Button
                        type="button"
                        variant={formData.userType === USER_TYPES.INDIVIDUAL ? "default" : "outline"}
                        onClick={() => updateField('userType', USER_TYPES.INDIVIDUAL)}
                        className="py-3 h-auto flex-col text-center"
                        icon={User}
                    >
                        <span className="font-semibold">Type 1</span>
                        <span className="text-xs font-normal opacity-90">Doctor/Student</span>
                    </Button>
                    <Button
                        type="button"
                        variant={formData.userType === USER_TYPES.INSTITUTION ? "default" : "outline"}
                        onClick={() => updateField('userType', USER_TYPES.INSTITUTION)}
                        className="py-3 h-auto flex-col text-center"
                        icon={Building}
                    >
                        <span className="font-semibold">Type 2</span>
                        <span className="text-xs font-normal opacity-90">Institution</span>
                    </Button>
                    <Button
                        type="button"
                        variant={formData.userType === USER_TYPES.COMMERCIAL ? "default" : "outline"}
                        onClick={() => updateField('userType', USER_TYPES.COMMERCIAL)}
                        className="py-3 h-auto flex-col text-center"
                        icon={DollarSign}
                    >
                        <span className="font-semibold">Type 3</span>
                        <span className="text-xs font-normal opacity-90">Commercial Brand</span>
                    </Button>
                </div>
            </div>

            <button type="submit" className="w-full mt-6" icon={ChevronRight} disabled={!formData.userType}>
                Continue to Verification
            </button>
        </form>
    );

    const renderStep2 = () => (
        <div className="space-y-6">
            {ConditionalFields}
        </div>
    );


    const renderStep3 = () => (
        <form onSubmit={handleVerificationSubmit} className="space-y-6">
            <div className="text-center space-y-2">
                <CardTitle className="text-2xl">Verify Your Email</CardTitle>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    We sent a 6-digit code to **{formData.email}**. Please check your inbox.
                </p>
            </div>

            <div className="space-y-1">
                <Label htmlFor="verificationCode">Verification Code</Label>
                <div className="relative">
                    <Input
                        id="verificationCode"
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="Enter 6-digit code"
                        required
                        className="text-center text-lg tracking-[.5em] focus:tracking-normal pl-4 pr-4"
                    />
                </div>
            </div>

            <div className="flex justify-between gap-4 mt-6">
                <Button
                    type="button"
                    variant="link"
                    onClick={resendVerificationCode}
                    disabled={isSendingCode}
                    className="flex-1 text-center"
                >
                    {isSendingCode ? "Sending..." : "Resend Code"}
                </Button>
            </div>

            <div className="flex justify-between gap-4">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setStep(1)}
                    icon={ChevronLeft}
                    className="flex-1"
                >
                    Back
                </Button>
                <button
                    type="submit"
                    className="flex-1"
                    icon={CheckCircle}
                    disabled={isSubmitting || verificationCode.length === 0}
                >
                    {isSubmitting ? "Continuing..." : "Verify"}
                </button>
            </div>
        </form>
    );


    // ÉTAPE 7: Succès et Validation (Ancienne Étape 4)
    const renderStep7 = () => {
        return (
            <div className="text-center py-10">
                <Clock className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <CardTitle className="mb-2">Registration Submitted!</CardTitle>
                <p className="text-gray-600 dark:text-gray-400 mb-6 font-semibold">
                    Thank you for signing up to our platform!
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
                    Your account details have been successfully submitted for **validation**.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                    You will receive an **Email** and a **WhatsApp message** once your account is fully validated and activated.
                </p>

                <Button
                    onClick={() => navigate("/SignInPage")}
                    className="w-full mt-4"
                    icon={ChevronLeft}
                >
                    Go to Sign In Page
                </Button>
            </div>
        );
    };

    // ÉTAPE 5: Détails Personnels du Représentant (pour les Type 2)
    const renderStep5 = () => {
        return (
            <form onSubmit={handleSignUp} className="space-y-6">
                <div className="text-center space-y-2 mb-6">
                    <CardTitle className="text-2xl">4. Representative Profile</CardTitle>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        You are the representative for **{formData.officialName}**, {formData.city} - {formData.country}.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="repFirstName">First Name</Label>
                        <Input id="repFirstName" value={formData.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="repLastName">Last Name</Label>
                        <Input id="repLastName" value={formData.lastName} onChange={(e) => updateField('lastName', e.target.value)} required />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="birthDate">Date of Birth</Label>
                        <Input
                            id="birthDate"
                            type="date"
                            value={formData.birthDate}
                            onChange={(e) => updateField('birthDate', e.target.value)}
                            required
                        />
                    </div>
                    {/* CHAMP GENDER */}
                    <div className="space-y-1">
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                            id="gender"
                            value={formData.gender}
                            onChange={(e) => updateField('gender', e.target.value)}
                            required
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </Select>
                    </div>
                </div>

                <div className="space-y-1">
                    <Label htmlFor="contactRole">Your Role in the Institution</Label>
                    <Input id="contactRole" value={formData.contactRole} onChange={(e) => updateField('contactRole', e.target.value)} placeholder="e.g., Department Head, Program Director" required />
                </div>

                {/* MODIFIÉ: CHAMP PHONE NUMBER pour Type 2 Représentant */}
                <div className="space-y-1">
                    <Label htmlFor="phoneNumber">Contact Phone Number (for WhatsApp validation)</Label>
                    <PhoneNumberInput
                        id="phoneNumber"
                        phoneCode={formData.phoneCode}
                        phoneNumberBase={formData.phoneNumberBase}
                        onCodeChange={(e) => updateField('phoneCode', e.target.value)}
                        onNumberChange={(e) => updateField('phoneNumberBase', e.target.value)}
                        required
                    />
                </div>
                {/* FIN MODIFICATION */}

                <div className="flex justify-between gap-4 mt-6">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setStep(2)}
                        icon={ChevronLeft}
                        className="flex-1"
                    >
                        Back
                    </Button>
                    <button type="submit" className="flex-1" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Registration"}
                    </button>
                </div>
            </form>
        );
    };

    const getTitle = () => {
        switch (step) {
            case 1: return "1. Account Credentials";
            case 3: return "2. Email Verification";
            case 2: return formData.userType === USER_TYPES.INSTITUTION ? "3. Select Institution / Branch" : "3. Profile Details";
            case 5: return "4. Representative Profile";
            case 7: return "Registration Success (Step 7)";
            default: return "Sign Up";
        }
    };

    // Pour l'indicateur de progression, on compte les étapes logiques
    const progressSteps = {
        [USER_TYPES.INDIVIDUAL]: [1, 3, 2, 7], // Credentials -> Verify -> Profile -> Success
        [USER_TYPES.COMMERCIAL]: [1, 3, 2, 7], // Credentials -> Verify -> Profile -> Success
        [USER_TYPES.INSTITUTION]: [1, 3, 2, 5, 7], // Credentials -> Verify -> Institution Select -> Rep. Profile -> Success
    };

    const maxSteps = formData.userType === USER_TYPES.INSTITUTION ? 5 : 4;
    const currentStepIndex = (progressSteps[formData.userType] || []).indexOf(step) + 1;


    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle>{getTitle()}</CardTitle>
                    {step !== 7 && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {step === 1 ? "Start by choosing your account type." :
                                step === 3 ? `Verify your email to continue.` :
                                    step === 2 && formData.userType === USER_TYPES.INSTITUTION ? `Find your branch by location.` :
                                        step === 5 ? `Complete your personal details for authorization.` :
                                            `Complete the details for your ${formData.userType} profile.`}
                        </p>
                    )}
                </CardHeader>
                <CardContent>
                    {/* Progress Indicator (Affichage dynamique) */}
                    {step !== 7 && (
                        <div className="flex items-center mb-6">
                            {Array.from({ length: maxSteps }, (_, index) => (
                                <div
                                    key={index}
                                    className={`h-1 rounded-full ${index < maxSteps - 1 ? 'flex-1 mr-1' : ''} ${index < currentStepIndex ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'}`}
                                ></div>
                            ))}
                        </div>
                    )}

                    {/* LOGIQUE DE RENDU: */}
                    {step === 1 && renderStep1()}
                    {step === 3 && renderStep3()}

                    {step === 2 && renderStep2()}

                    {step === 5 && formData.userType === USER_TYPES.INSTITUTION && renderStep5()}

                    {step === 7 && renderStep7()}


                    {/* Le pied de page est masqué à l'étape finale */}
                    {step !== 7 && (
                        <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                            Already have an account?{" "}
                            <Button
                                variant="link"
                                onClick={() => navigate("/WaitingForAccountConfirmation")}
                                className="font-medium"
                            >
                                Sign In
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}