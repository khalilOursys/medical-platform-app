import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    BookOpen, Plus, Video, FileText, HelpCircle, ChevronRight, ChevronLeft,
    Image as ImageIcon, Upload, Settings, DollarSign, Award,
    Globe, BarChart3, Lock, Trash2, GripVertical, Eye,
    CheckCircle, ArrowLeft, Save, X, Edit2,
    Bold, Italic, List, ListOrdered, Type
} from 'lucide-react';

export default function ECourseCreator() {
    // --- State Management ---
    const [step, setStep] = useState('setup'); // setup, chapters, lesson-editor, settings, preview

    // Course Basic Info
    const [courseName, setCourseName] = useState('');
    const [mainCategory, setMainCategory] = useState('');
    const [subCategory, setSubCategory] = useState('');

    // Content State
    const [chapters, setChapters] = useState([]);
    const [editingLesson, setEditingLesson] = useState(null); // { chapterId, lesson }

    // Editor Specific State
    const [currentPageIndex, setCurrentPageIndex] = useState(0);
    const textAreaRef = useRef(null);

    // Temporary State for Dialogs
    const [showChapterDialog, setShowChapterDialog] = useState(false);
    const [newChapterName, setNewChapterName] = useState('');

    // Settings State
    const [settings, setSettings] = useState({
        accessibility: 'public',
        language: 'en',
        difficulty: 'beginner',
        price: '',
        isFree: false,
        hasCertificate: false,
        certificateTitle: '',
        references: '',
        imagePreview: null
    });

    const [isPublishing, setIsPublishing] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    // --- Constants ---
    const categories = [
        { value: 'dentist', label: 'Dentist' },
        { value: 'orthodontist', label: 'Orthodontist' },
        { value: 'neurologist', label: 'Neurologist' },
        { value: 'cardiologist', label: 'Cardiologist' },
        { value: 'surgeon', label: 'Surgeon' },
    ];

    const subCategories = {
        orthodontist: [
            { value: 'aligners', label: 'Aligners' },
            { value: 'braces', label: 'Braces' },
            { value: 'retention', label: 'Retention' },
        ],
        dentist: [
            { value: 'restorative', label: 'Restorative' },
            { value: 'endodontics', label: 'Endodontics' },
            { value: 'periodontics', label: 'Periodontics' },
        ],
    };

    // --- Handlers ---

    const handleAddChapter = () => {
        if (newChapterName.trim()) {
            const newChapter = {
                id: Date.now(),
                name: newChapterName,
                lessons: []
            };
            setChapters([...chapters, newChapter]);
            setNewChapterName('');
            setShowChapterDialog(false);
        }
    };

    const handleDeleteChapter = (chapterId) => {
        setChapters(chapters.filter(c => c.id !== chapterId));
    };

    const handleDeleteLesson = (chapterId, lessonId) => {
        setChapters(chapters.map(chapter => {
            if (chapter.id === chapterId) {
                return {
                    ...chapter,
                    lessons: chapter.lessons.filter(l => l.id !== lessonId)
                };
            }
            return chapter;
        }));
    };

    const initNewLesson = (chapterId) => {
        setEditingLesson({
            chapterId,
            lesson: {
                id: Date.now(),
                name: '',
                type: 'text',
                content: {
                    // For Text lessons, we initialize with one empty page
                    pages: [{ id: Date.now(), text: '', image: null }],
                    videoFile: null,
                    questions: []
                }
            }
        });
        setCurrentPageIndex(0);
        setStep('lesson-editor');
    };

    const handleSaveLesson = () => {
        if (!editingLesson || !editingLesson.lesson.name) return;

        setChapters(chapters.map(chapter => {
            if (chapter.id === editingLesson.chapterId) {
                const lessonExists = chapter.lessons.find(l => l.id === editingLesson.lesson.id);
                let updatedLessons;
                if (lessonExists) {
                    updatedLessons = chapter.lessons.map(l => l.id === editingLesson.lesson.id ? editingLesson.lesson : l);
                } else {
                    updatedLessons = [...chapter.lessons, editingLesson.lesson];
                }
                return { ...chapter, lessons: updatedLessons };
            }
            return chapter;
        }));

        setEditingLesson(null);
        setStep('chapters');
    };

    const handlePublishCourse = () => {
        setIsPublishing(true);
        setTimeout(() => {
            setIsPublishing(false);
            setShowSuccessDialog(true);
        }, 1500);
    };

    // --- Text Editor Specific Handlers ---

    const insertFormat = (startTag, endTag = '') => {
        const textarea = textAreaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const before = text.substring(0, start);
        const selection = text.substring(start, end);
        const after = text.substring(end);

        const newText = before + startTag + selection + endTag + after;

        // Update state
        const { lesson } = editingLesson;
        const updatedPages = [...lesson.content.pages];
        updatedPages[currentPageIndex] = { ...updatedPages[currentPageIndex], text: newText };

        setEditingLesson({
            ...editingLesson,
            lesson: { ...lesson, content: { ...lesson.content, pages: updatedPages } }
        });

        // Restore focus (timeout needed for React re-render)
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + startTag.length, end + startTag.length);
        }, 0);
    };

    const handleAddPage = () => {
        const { lesson } = editingLesson;
        const newPage = { id: Date.now(), text: '', image: null };
        const updatedPages = [...lesson.content.pages, newPage];

        setEditingLesson({
            ...editingLesson,
            lesson: { ...lesson, content: { ...lesson.content, pages: updatedPages } }
        });
        setCurrentPageIndex(updatedPages.length - 1); // Go to new page
    };

    const handleDeletePage = () => {
        const { lesson } = editingLesson;
        if (lesson.content.pages.length <= 1) return; // Prevent deleting last page

        const updatedPages = lesson.content.pages.filter((_, idx) => idx !== currentPageIndex);

        setEditingLesson({
            ...editingLesson,
            lesson: { ...lesson, content: { ...lesson.content, pages: updatedPages } }
        });
        setCurrentPageIndex(prev => Math.max(0, prev - 1));
    };

    // --- Render Steps ---

    const renderSetup = () => (
        <Card>
            <CardHeader>
                <CardTitle>Course Setup</CardTitle>
                <CardDescription>Enter the basic details for your course</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <label className="text-sm font-medium mb-2 block">Course Name *</label>
                    <Input
                        placeholder="Enter course name"
                        value={courseName}
                        onChange={(e) => setCourseName(e.target.value)}
                        className="text-base"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium mb-2 block">Main Category *</label>
                        <Select value={mainCategory} onValueChange={setMainCategory}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select main category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(cat => (
                                    <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {mainCategory && subCategories[mainCategory] && (
                        <div>
                            <label className="text-sm font-medium mb-2 block">Sub-Category</label>
                            <Select value={subCategory} onValueChange={setSubCategory}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select sub-category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subCategories[mainCategory].map(sub => (
                                        <SelectItem key={sub.value} value={sub.value}>{sub.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                </div>

                <div className="flex justify-end pt-4">
                    <Button
                        onClick={() => setStep('chapters')}
                        disabled={!courseName.trim() || !mainCategory}
                    >
                        Continue to Chapters
                        <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );

    const renderChapters = () => (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Course Curriculum</h2>
                <Button onClick={() => setShowChapterDialog(true)}>
                    <Plus className="mr-2 h-4 w-4" /> Add Chapter
                </Button>
            </div>

            {chapters.length === 0 ? (
                <Card className="border-dashed">
                    <CardContent className="py-12 text-center">
                        <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">No chapters yet</h3>
                        <p className="text-gray-500 mb-4">Start by creating your first chapter</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {chapters.map((chapter, idx) => (
                        <Card key={chapter.id}>
                            <CardHeader className="py-4 bg-gray-50 dark:bg-gray-800/50">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <GripVertical className="h-5 w-5 text-gray-400" />
                                        <span className="font-semibold">Chapter {idx + 1}: {chapter.name}</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" onClick={() => handleDeleteChapter(chapter.id)}>
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4">
                                {chapter.lessons.length > 0 && (
                                    <div className="space-y-2 mb-4">
                                        {chapter.lessons.map((lesson, lIdx) => (
                                            <div key={lesson.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm text-gray-400">{lIdx + 1}</span>
                                                    {lesson.type === 'video' && <Video className="h-4 w-4 text-blue-500" />}
                                                    {lesson.type === 'text' && <FileText className="h-4 w-4 text-green-500" />}
                                                    {lesson.type === 'quiz' && <HelpCircle className="h-4 w-4 text-purple-500" />}
                                                    <span className="font-medium">{lesson.name}</span>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button variant="ghost" size="sm" onClick={() => {
                                                        // Ensure pages array exists for old data
                                                        const safeLesson = { ...lesson };
                                                        if (safeLesson.type === 'text' && !safeLesson.content.pages) {
                                                            safeLesson.content.pages = [{ id: Date.now(), text: safeLesson.content.text || '', image: null }];
                                                        }
                                                        setEditingLesson({ chapterId: chapter.id, lesson: safeLesson });
                                                        setCurrentPageIndex(0);
                                                        setStep('lesson-editor');
                                                    }}>
                                                        <Edit2 className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleDeleteLesson(chapter.id, lesson.id)}>
                                                        <Trash2 className="h-4 w-4 text-red-500" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <Button variant="outline" size="sm" className="w-full" onClick={() => initNewLesson(chapter.id)}>
                                    <Plus className="mr-2 h-4 w-4" /> Add Lesson
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={() => setStep('setup')}>Back</Button>
                <Button onClick={() => setStep('settings')} disabled={chapters.length === 0}>
                    Next: Settings
                </Button>
            </div>
        </div>
    );

    const renderLessonEditor = () => {
        if (!editingLesson) return null;
        const { lesson } = editingLesson;

        const updateLessonState = (updates) => {
            setEditingLesson({
                ...editingLesson,
                lesson: { ...lesson, ...updates }
            });
        };

        const updateQuestion = (idx, field, value) => {
            const questions = [...(lesson.content.questions || [])];
            questions[idx] = { ...questions[idx], [field]: value };
            updateLessonState({ content: { ...lesson.content, questions } });
        };

        return (
            <div className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                    <Button variant="ghost" onClick={() => setStep('chapters')}>
                        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Chapters
                    </Button>
                    <h2 className="text-xl font-bold">Edit Lesson</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Lesson Content</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <label className="text-sm font-medium mb-2 block">Lesson Name</label>
                                <Input
                                    value={lesson.name}
                                    onChange={(e) => updateLessonState({ name: e.target.value })}
                                    placeholder="Enter lesson title"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-2 block">Type</label>
                                <Select value={lesson.type} onValueChange={(val) => updateLessonState({ type: val })}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="video">Video Lesson</SelectItem>
                                        <SelectItem value="text">Text / Article</SelectItem>
                                        <SelectItem value="quiz">Quiz</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Dynamic Content Editor based on Type */}
                            <div className="pt-4 border-t">
                                {lesson.type === 'video' && (
                                    <div className="border-2 border-dashed rounded-lg p-10 text-center">
                                        <Video className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                        <p className="mb-2 font-medium">Upload Video Content</p>
                                        <Input
                                            type="file"
                                            accept="video/*"
                                            className="max-w-xs mx-auto"
                                            onChange={(e) => {
                                                if (e.target.files?.[0]) {
                                                    updateLessonState({ content: { ...lesson.content, videoFile: e.target.files[0] } });
                                                }
                                            }}
                                        />
                                        {lesson.content?.videoFile && (
                                            <p className="mt-2 text-sm text-green-600">Selected: {lesson.content.videoFile.name}</p>
                                        )}
                                    </div>
                                )}

                                {lesson.type === 'text' && (
                                    <div className="space-y-4">
                                        {/* Pagination Header */}
                                        <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-2 rounded-lg">
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    disabled={currentPageIndex === 0}
                                                    onClick={() => setCurrentPageIndex(prev => prev - 1)}
                                                >
                                                    <ChevronLeft className="h-4 w-4" />
                                                </Button>
                                                <span className="text-sm font-medium">
                                                    Page {currentPageIndex + 1} of {lesson.content.pages.length}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    disabled={currentPageIndex === lesson.content.pages.length - 1}
                                                    onClick={() => setCurrentPageIndex(prev => prev + 1)}
                                                >
                                                    <ChevronRight className="h-4 w-4" />
                                                </Button>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="ghost" onClick={handleAddPage}>
                                                    <Plus className="h-4 w-4 mr-2" /> Add Page
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    className="text-red-500"
                                                    disabled={lesson.content.pages.length === 1}
                                                    onClick={handleDeletePage}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Page Content Editor */}
                                        <div className="border rounded-md overflow-hidden">
                                            {/* Formatting Toolbar */}
                                            <div className="flex items-center gap-1 p-2 bg-gray-50 dark:bg-gray-800 border-b">
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => insertFormat('**', '**')}>
                                                    <Bold className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => insertFormat('*', '*')}>
                                                    <Italic className="h-4 w-4" />
                                                </Button>
                                                <div className="w-px h-4 bg-gray-300 mx-1" />
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => insertFormat('# ')}>
                                                    <Type className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => insertFormat('### ')}>
                                                    <Type className="h-3 w-3" />
                                                </Button>
                                                <div className="w-px h-4 bg-gray-300 mx-1" />
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => insertFormat('- ')}>
                                                    <List className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => insertFormat('1. ')}>
                                                    <ListOrdered className="h-4 w-4" />
                                                </Button>
                                            </div>

                                            {/* Text Area */}
                                            <textarea
                                                ref={textAreaRef}
                                                className="w-full min-h-[300px] p-4 focus:outline-none bg-white dark:bg-gray-900 resize-y"
                                                value={lesson.content.pages[currentPageIndex]?.text || ''}
                                                onChange={(e) => {
                                                    const updatedPages = [...lesson.content.pages];
                                                    updatedPages[currentPageIndex] = {
                                                        ...updatedPages[currentPageIndex],
                                                        text: e.target.value
                                                    };
                                                    updateLessonState({ content: { ...lesson.content, pages: updatedPages } });
                                                }}
                                                placeholder="Write your lesson content here..."
                                            />
                                        </div>

                                        {/* Image Upload for this Page */}
                                        <div className="border border-dashed rounded-lg p-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-16 w-16 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                                                    {lesson.content.pages[currentPageIndex]?.image ? (
                                                        <img
                                                            src={URL.createObjectURL(lesson.content.pages[currentPageIndex].image)}
                                                            className="h-full w-full object-cover"
                                                            alt="Page attachment"
                                                        />
                                                    ) : (
                                                        <ImageIcon className="h-6 w-6 text-gray-400" />
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium mb-1">Page Image (Optional)</p>
                                                    <Input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => {
                                                            if (e.target.files?.[0]) {
                                                                const updatedPages = [...lesson.content.pages];
                                                                updatedPages[currentPageIndex] = {
                                                                    ...updatedPages[currentPageIndex],
                                                                    image: e.target.files[0]
                                                                };
                                                                updateLessonState({ content: { ...lesson.content, pages: updatedPages } });
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {lesson.type === 'quiz' && (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-medium">Questions</h3>
                                            <Button size="sm" variant="outline" onClick={() => {
                                                const q = [...(lesson.content.questions || [])];
                                                q.push({ id: Date.now(), type: 'multiple-choice', question: '', options: ['', ''], correctAnswer: 0 });
                                                updateLessonState({ content: { ...lesson.content, questions: q } });
                                            }}>
                                                <Plus className="h-4 w-4 mr-1" /> Add Question
                                            </Button>
                                        </div>
                                        {(lesson.content.questions || []).map((q, idx) => (
                                            <Card key={q.id} className="bg-gray-50 dark:bg-gray-900">
                                                <CardContent className="pt-4 space-y-3">
                                                    <Input
                                                        placeholder="Question text"
                                                        value={q.question}
                                                        onChange={(e) => updateQuestion(idx, 'question', e.target.value)}
                                                    />
                                                    {q.type === 'multiple-choice' && (
                                                        <div className="space-y-2 pl-4 border-l-2">
                                                            {q.options.map((opt, optIdx) => (
                                                                <div key={optIdx} className="flex gap-2">
                                                                    <div className="pt-2 text-xs text-gray-400">Opt {optIdx + 1}</div>
                                                                    <Input
                                                                        value={opt}
                                                                        onChange={(e) => {
                                                                            const newOptions = [...q.options];
                                                                            newOptions[optIdx] = e.target.value;
                                                                            updateQuestion(idx, 'options', newOptions);
                                                                        }}
                                                                        className="h-8"
                                                                    />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                    <Button size="sm" variant="ghost" className="text-red-500 h-8" onClick={() => {
                                                        const newQ = lesson.content.questions.filter((_, i) => i !== idx);
                                                        updateLessonState({ content: { ...lesson.content, questions: newQ } });
                                                    }}>Remove Question</Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">Lesson Settings</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Button className="w-full mb-2" onClick={handleSaveLesson}>
                                    <Save className="mr-2 h-4 w-4" /> Save Lesson
                                </Button>
                                <Button variant="outline" className="w-full" onClick={() => setStep('chapters')}>
                                    Cancel
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    };

    const renderSettings = () => (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Settings className="h-5 w-5" /> General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Language</label>
                            <Select value={settings.language} onValueChange={(val) => setSettings({ ...settings, language: val })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en">English</SelectItem>
                                    <SelectItem value="es">Spanish</SelectItem>
                                    <SelectItem value="fr">French</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Difficulty</label>
                            <Select value={settings.difficulty} onValueChange={(val) => setSettings({ ...settings, difficulty: val })}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="beginner">Beginner</SelectItem>
                                    <SelectItem value="intermediate">Intermediate</SelectItem>
                                    <SelectItem value="advanced">Advanced</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5" /> Pricing</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 mb-4">
                        <input
                            type="checkbox"
                            id="isFree"
                            className="rounded border-gray-300"
                            checked={settings.isFree}
                            onChange={(e) => setSettings({ ...settings, isFree: e.target.checked })}
                        />
                        <label htmlFor="isFree" className="text-sm font-medium">This is a free course</label>
                    </div>
                    {!settings.isFree && (
                        <div>
                            <label className="text-sm font-medium mb-2 block">Price (USD)</label>
                            <Input
                                type="number"
                                placeholder="0.00"
                                value={settings.price}
                                onChange={(e) => setSettings({ ...settings, price: e.target.value })}
                                className="max-w-xs"
                            />
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={() => setStep('chapters')}>Back</Button>
                <Button onClick={() => setStep('preview')}>Next: Preview & Publish</Button>
            </div>
        </div>
    );

    const renderPreview = () => (
        <div className="space-y-6">
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
                <CardContent className="pt-6">
                    <div className="flex gap-6">
                        <div className="h-32 w-48 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                            <ImageIcon className="h-8 w-8 text-gray-400" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold mb-2">{courseName}</h2>
                            <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> {chapters.length} Chapters</span>
                                <span className="flex items-center gap-1"><Globe className="h-4 w-4" /> {settings.language}</span>
                                <span className="flex items-center gap-1"><BarChart3 className="h-4 w-4" /> {settings.difficulty}</span>
                            </div>
                            <div className="text-xl font-bold text-green-600">
                                {settings.isFree ? 'Free' : `$${settings.price}`}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Content Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    {chapters.map((chap, idx) => (
                        <div key={chap.id} className="mb-4 last:mb-0">
                            <h4 className="font-semibold mb-2">Chapter {idx + 1}: {chap.name}</h4>
                            <ul className="ml-4 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                                {chap.lessons.map(l => (
                                    <li key={l.id} className="flex items-center gap-2">
                                        {l.type === 'video' ? <Video className="h-3 w-3" /> : l.type === 'quiz' ? <HelpCircle className="h-3 w-3" /> : <FileText className="h-3 w-3" />}
                                        {l.name}
                                        {l.type === 'text' && l.content.pages && (
                                            <span className="text-xs text-gray-400">({l.content.pages.length} pages)</span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={() => setStep('settings')}>Back</Button>
                <Button
                    className="bg-green-600 hover:bg-green-700"
                    onClick={handlePublishCourse}
                    disabled={isPublishing}
                >
                    {isPublishing ? 'Publishing...' : 'Publish Course'}
                </Button>
            </div>
        </div>
    );

    // --- Main Render ---
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        Create New E-Course
                    </h1>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className={step === 'setup' ? 'text-blue-600 font-bold' : ''}>Setup</span>
                        <ChevronRight className="h-4 w-4" />
                        <span className={step === 'chapters' || step === 'lesson-editor' ? 'text-blue-600 font-bold' : ''}>Curriculum</span>
                        <ChevronRight className="h-4 w-4" />
                        <span className={step === 'settings' ? 'text-blue-600 font-bold' : ''}>Settings</span>
                        <ChevronRight className="h-4 w-4" />
                        <span className={step === 'preview' ? 'text-blue-600 font-bold' : ''}>Preview</span>
                    </div>
                </div>

                {/* Content Area */}
                <div className="min-h-[600px]">
                    {step === 'setup' && renderSetup()}
                    {step === 'chapters' && renderChapters()}
                    {step === 'lesson-editor' && renderLessonEditor()}
                    {step === 'settings' && renderSettings()}
                    {step === 'preview' && renderPreview()}
                </div>

                {/* Chapter Dialog */}
                {showChapterDialog && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <Card className="w-full max-w-md">
                            <CardHeader>
                                <CardTitle>Create New Chapter</CardTitle>
                                <CardDescription>Enter a name for your chapter</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Input
                                    placeholder="Chapter name"
                                    value={newChapterName}
                                    onChange={(e) => setNewChapterName(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddChapter()}
                                />
                                <div className="flex gap-3 justify-end">
                                    <Button variant="outline" onClick={() => setShowChapterDialog(false)}>Cancel</Button>
                                    <Button onClick={handleAddChapter}>Create Chapter</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Success Dialog */}
                {showSuccessDialog && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <Card className="w-full max-w-md text-center">
                            <CardContent className="pt-6">
                                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Course Published!</h3>
                                <p className="text-gray-600 mb-6">Your course is now live.</p>
                                <Button onClick={() => {
                                    setShowSuccessDialog(false);
                                    setStep('setup');
                                    setCourseName('');
                                    setChapters([]);
                                }}>Create Another Course</Button>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}