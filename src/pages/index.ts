export const GET = () => {
	return Response.json({
		PUBLIC_NAME: import.meta.env.PUBLIC_NAME ?? null,
		SECRET_TOKEN: import.meta.env.SECRET_TOKEN ?? null,
	});
};
