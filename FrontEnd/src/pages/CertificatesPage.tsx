import { useState } from "react";
import { 
  Award, 
  Download, 
  Share2, 
  Eye, 
  Filter, 
  SortAsc, 
  Calendar,
  Building,
  Search
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  dateEarned: string;
  type: "Course Completion" | "CME Credits" | "Specialization";
  credits?: number;
  thumbnail: string;
  tags?: string[];
}

// Mock data - in a real app, this would come from an API
const mockCertificates: Certificate[] = [
  {
    id: "1",
    title: "Advanced Cardiology: Heart Disease Management",
    issuer: "E-Learn Medical Platform",
    dateEarned: "2024-01-15",
    type: "Course Completion",
    thumbnail: "/placeholder.svg",
    tags: ["cardiology", "heart disease", "medical", "advanced"]
  },
  {
    id: "2",
    title: "Emergency Medicine Fundamentals",
    issuer: "Accredited by American Medical Association",
    dateEarned: "2024-02-20",
    type: "CME Credits",
    credits: 12,
    thumbnail: "/placeholder.svg",
    tags: ["emergency", "medicine", "fundamentals", "AMA"]
  },
  {
    id: "3",
    title: "Pediatric Care Specialization",
    issuer: "E-Learn Medical Platform",
    dateEarned: "2024-03-10",
    type: "Specialization",
    thumbnail: "/placeholder.svg",
    tags: ["pediatric", "children", "care", "specialization"]
  }
];

const CertificatesPage = () => {
  const [certificates] = useState<Certificate[]>(mockCertificates);
  const [sortBy, setSortBy] = useState<string>("date-newest");
  const [filterBy, setFilterBy] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleViewDetails = (certificateId: string) => {
    console.log("View details for certificate:", certificateId);
    // In a real app, this would open a modal with full certificate details
  };

  const handleDownload = (certificateId: string) => {
    console.log("Download certificate:", certificateId);
    // In a real app, this would trigger a PDF download
  };

  const handleShare = (certificateId: string) => {
    console.log("Share certificate:", certificateId);
    // In a real app, this would open sharing options
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCertificateTypeColor = (type: Certificate['type']) => {
    switch (type) {
      case "Course Completion":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "CME Credits":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Specialization":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const filteredAndSortedCertificates = certificates
    .filter(cert => {
      // Filter by type
      const typeMatch = filterBy === "all" || cert.type.toLowerCase().replace(/\s+/g, '-') === filterBy;
      
      // Filter by search query (course name or tags)
      const searchMatch = searchQuery === "" || 
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (cert.tags && cert.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
      
      return typeMatch && searchMatch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date-newest":
          return new Date(b.dateEarned).getTime() - new Date(a.dateEarned).getTime();
        case "date-oldest":
          return new Date(a.dateEarned).getTime() - new Date(b.dateEarned).getTime();
        case "name-asc":
          return a.title.localeCompare(b.title);
        case "name-desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

  if (certificates.length === 0) {
    return (
      <div className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">
            My Certificates
          </h1>
          
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-6">
              <Award className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              It looks like you haven't earned any certificates yet!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
              Complete courses and earn certificates to showcase your medical education achievements.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              Start a course today to earn your first certificate!
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            My Certificates
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            View, download, and share your earned learning achievements
          </p>
        </div>

        {/* Search Box */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search by course name or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filter and Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex items-center gap-2">
            <SortAsc className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-newest">Date Earned (Newest)</SelectItem>
                <SelectItem value="date-oldest">Date Earned (Oldest)</SelectItem>
                <SelectItem value="name-asc">Course Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Course Name (Z-A)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by:</span>
            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="course-completion">Course Completion</SelectItem>
                <SelectItem value="cme-credits">CME Credits</SelectItem>
                <SelectItem value="specialization">Specialization</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Certificate Grid */}
        {filteredAndSortedCertificates.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
            <Search className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No certificates found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedCertificates.map((certificate) => (
              <Card key={certificate.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="w-full h-40 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-lg flex items-center justify-center mb-4">
                    <Award className="w-16 h-16 text-blue-600 dark:text-blue-400" />
                  </div>
                  <Badge className={`w-fit ${getCertificateTypeColor(certificate.type)}`}>
                    {certificate.type}
                    {certificate.credits && ` (${certificate.credits} hours)`}
                  </Badge>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <CardTitle className="text-lg leading-tight mb-2">
                      {certificate.title}
                    </CardTitle>
                    
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        <span>{certificate.issuer}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(certificate.dateEarned)}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    {certificate.tags && certificate.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {certificate.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {certificate.tags.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{certificate.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewDetails(certificate.id)}
                      className="flex-1"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(certificate.id)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleShare(certificate.id)}
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificatesPage;
