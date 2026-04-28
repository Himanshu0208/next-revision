// POST endpoint to create posts
// Also handles GET to fetch all posts

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

// In-memory store (reset on server restart)
let posts: Post[] = [
  {
    id: '1',
    title: 'Welcome to Next.js',
    content: 'Next.js is a React framework for production',
    author: 'Admin',
    createdAt: new Date('2025-01-01').toISOString()
  },
  {
    id: '2',
    title: 'API Routes in Next.js',
    content: 'Learn how to build API routes',
    author: 'Admin',
    createdAt: new Date('2025-01-05').toISOString()
  }
];

let nextId = 3;

export async function GET() {
  return Response.json({
    posts,
    count: posts.length,
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: Request) {
  try {
    const data = await request.json() as Omit<Post, 'id' | 'createdAt'>;

    if (!data.title || !data.content) {
      return Response.json(
        { error: 'title and content are required' },
        { status: 400 }
      );
    }

    const newPost: Post = {
      id: String(nextId++),
      ...data,
      createdAt: new Date().toISOString()
    };

    posts.push(newPost);

    return Response.json(
      { message: 'Post created', post: newPost },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }
}
