"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Heart, User, Send } from "lucide-react";
interface Post {
    id: string;
    title: string;
    content: string;
    profiles: { name: string };
    created_at: string;
    likes_count: number;
    userLiked?: boolean;
}

interface Comment {
    id: string;
    content: string;
    profiles: { name: string };
    created_at: string;
}

export default function CommunityPage() {
    const [posts, setPosts] = useState<Post[]>([
        { id: '1', title: 'Best time to plant rice?', content: 'I am planning to plant rice this season. Any tips on the best time for the Sanchi region?', profiles: { name: 'Rajesh' }, created_at: new Date().toISOString(), likes_count: 5 },
        { id: '2', title: 'Organic fertilizer recommendations', content: 'What are some good organic fertilizers for wheat?', profiles: { name: 'Suresh' }, created_at: new Date().toISOString(), likes_count: 3 }
    ]);
    const [loading, setLoading] = useState(false);
    const [newPost, setNewPost] = useState({ title: "", content: "" });
    const [posting, setPosting] = useState(false);
    const [expandedPost, setExpandedPost] = useState<string | null>(null);
    const [comments, setComments] = useState<Record<string, Comment[]>>({
        '1': [{ id: 'c1', content: 'Early June is usually best.', profiles: { name: 'Amit' }, created_at: new Date().toISOString() }]
    });
    const [newComment, setNewComment] = useState("");

    const handlePost = (e: React.FormEvent) => {
        e.preventDefault();
        setPosting(true);
        const post: Post = {
            id: Math.random().toString(),
            title: newPost.title,
            content: newPost.content,
            profiles: { name: 'Farmer' },
            created_at: new Date().toISOString(),
            likes_count: 0
        };
        setPosts([post, ...posts]);
        setNewPost({ title: "", content: "" });
        setPosting(false);
    };

    const handleLike = (postId: string) => {
        setPosts(posts.map(p => p.id === postId ? { ...p, likes_count: p.likes_count + 1 } : p));
    };

    const loadComments = (postId: string) => {
        setExpandedPost(expandedPost === postId ? null : postId);
    };

    const handleComment = (postId: string) => {
        if (!newComment.trim()) return;
        const comment: Comment = {
            id: Math.random().toString(),
            content: newComment,
            profiles: { name: 'Farmer' },
            created_at: new Date().toISOString()
        };
        setComments({ ...comments, [postId]: [...(comments[postId] || []), comment] });
        setNewComment("");
    };

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <h1 className="mb-8 text-3xl font-bold">Community Forum</h1>
            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader><CardTitle>Create Post</CardTitle></CardHeader>
                        <CardContent>
                            <form onSubmit={handlePost} className="space-y-4">
                                <Input placeholder="Title" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} required />
                                <textarea
                                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    placeholder="Share something with the community..."
                                    value={newPost.content}
                                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                                    required
                                />
                                <Button type="submit" className="w-full" disabled={posting}>
                                    {posting ? "Posting..." : "Post"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-2 space-y-4">
                    {loading ? <p>Loading discussions...</p> : (
                        posts.map((post) => (
                            <Card key={post.id}>
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-bold">{post.title}</h3>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <User className="h-4 w-4 mr-1" />
                                            {post.profiles?.name || "Anonymous"}
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-400">{new Date(post.created_at).toLocaleDateString()}</p>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-700 whitespace-pre-wrap mb-4">{post.content}</p>
                                    <div className="flex gap-4 text-sm text-gray-500">
                                        <button onClick={() => handleLike(post.id)} className="flex items-center gap-1 hover:text-red-500 transition">
                                            <Heart className="h-4 w-4" /> {post.likes_count || 0}
                                        </button>
                                        <button onClick={() => loadComments(post.id)} className="flex items-center gap-1 hover:text-blue-500 transition">
                                            <MessageSquare className="h-4 w-4" /> Comments
                                        </button>
                                    </div>
                                    {expandedPost === post.id && (
                                        <div className="mt-4 pt-4 border-t space-y-3">
                                            {(comments[post.id] || []).map((c) => (
                                                <div key={c.id} className="bg-gray-50 p-3 rounded-lg">
                                                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                                                        <span className="font-medium">{c.profiles?.name || "User"}</span>
                                                        <span>{new Date(c.created_at).toLocaleDateString()}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-700">{c.content}</p>
                                                </div>
                                            ))}
                                            <div className="flex gap-2">
                                                <Input
                                                    placeholder="Write a comment..."
                                                    value={newComment}
                                                    onChange={(e) => setNewComment(e.target.value)}
                                                    onKeyDown={(e) => e.key === "Enter" && handleComment(post.id)}
                                                />
                                                <Button size="sm" onClick={() => handleComment(post.id)}>
                                                    <Send className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))
                    )}
                    {!loading && posts.length === 0 && <p>No posts yet. Be the first to share!</p>}
                </div>
            </div>
        </div>
    );
}
