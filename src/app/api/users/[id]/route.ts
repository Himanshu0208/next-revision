// Dynamic route: /api/users/[id]

interface Props {
  params: Promise<{ id: string }>;
}

// Sample user data
const users: Record<string, {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
}> = {
  '1': { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', active: true },
  '2': { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', active: true },
  '3': { id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'user', active: false },
};

export async function GET(request: Request, { params }: Props) {
  const { id } = await params;
  const user = users[id];

  if (!user) {
    return Response.json(
      { error: 'User not found' },
      { status: 404 }
    );
  }

  return Response.json({
    user,
    timestamp: new Date().toISOString()
  });
}

export async function PUT(request: Request, { params }: Props) {
  const { id } = await params;
  const user = users[id];

  if (!user) {
    return Response.json(
      { error: 'User not found' },
      { status: 404 }
    );
  }

  try {
    const updates = await request.json();
    const updatedUser = { ...user, ...updates };
    users[id] = updatedUser;

    return Response.json({
      message: 'User updated',
      user: updatedUser
    });
  } catch {
    return Response.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request, { params }: Props) {
  const { id } = await params;

  if (!users[id]) {
    return Response.json(
      { error: 'User not found' },
      { status: 404 }
    );
  }

  delete users[id];
  return Response.json({
    message: 'User deleted',
    id
  });
}
