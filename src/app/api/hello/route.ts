// Simple GET endpoint
export async function GET() {
  return Response.json({
    message: 'Hello, World!',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
}

// POST example
export async function POST(request: Request) {
  try {
    const data = await request.json();
    return Response.json({
      received: data,
      timestamp: new Date().toISOString(),
      status: 'success'
    });
  } catch {
    return Response.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }
}
