import { Course } from '@/types/course';
import { CourseService } from '@/services/courseService';

export class CourseDetailsPresenter {
  private courseService: CourseService;
  private courseData: Course | null = null;
  private activeTab: string = 'Overview';
  private isLoading: boolean = false;
  private error: string | null = null;
  private updateView: () => void;

  constructor(courseService: CourseService, updateView: () => void) {
    this.courseService = courseService;
    this.updateView = updateView;
  }

  async init(courseId: string): Promise<void> {
    this.isLoading = true;
    this.error = null;
    this.updateView();

    try {
      this.courseData = await this.courseService.getCourseDetails(courseId);
      this.isLoading = false;
      this.updateView();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to load course';
      this.isLoading = false;
      this.updateView();
    }
  }

  handleTabChange(tabName: string): void {
    this.activeTab = tabName;
    this.updateView();
  }

  handleEnrollClick(): void {
    console.log('Enroll clicked for course:', this.courseData?.id);
    // Implement enrollment logic here
  }

  handleShareClick(): void {
    console.log('Share clicked for course:', this.courseData?.title);
    // Implement share logic here
  }

  handleDownloadClick(): void {
    console.log('Download clicked for course:', this.courseData?.title);
    // Implement download logic here
  }

  handleUserRating(rating: number): void {
    console.log('User submitted rating:', rating, 'for course:', this.courseData?.title);
    // In a real application, this would send the rating to your backend
    // For now, we'll just log it
  }

  get loading(): boolean {
    return this.isLoading;
  }

  get errorMessage(): string | null {
    return this.error;
  }

  get currentTab(): string {
    return this.activeTab;
  }

  get course(): Course | null {
    return this.courseData;
  }
}
