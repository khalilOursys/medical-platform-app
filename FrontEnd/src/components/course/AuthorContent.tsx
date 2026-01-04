
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Author } from '@/types/course';

interface AuthorContentProps {
  author: Author;
}

export function AuthorContent({ author }: AuthorContentProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {author.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
          </div>
          
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {author.name}
            </h2>
            <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
              {author.title}
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              {author.bio}
            </p>
            
            <div className="flex flex-wrap gap-3">
              {author.socialLinks.website && (
                <Button variant="outline" size="sm" asChild>
                  <a href={author.socialLinks.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Website
                  </a>
                </Button>
              )}
              {author.socialLinks.twitter && (
                <Button variant="outline" size="sm" asChild>
                  <a href={author.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Twitter
                  </a>
                </Button>
              )}
              {author.socialLinks.linkedin && (
                <Button variant="outline" size="sm" asChild>
                  <a href={author.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    LinkedIn
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
