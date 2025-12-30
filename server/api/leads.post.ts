export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Validate body
  if (!body.email || !body.name) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and email are required',
    });
  }

  // Simulate storing lead
  console.log('New Lead Received:', body);

  return { success: true, message: 'Lead captured successfully' };
});
