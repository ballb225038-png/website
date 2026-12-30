// Build-time values. Nothing to edit here.
export default {
  preview: !!process.env.PREVIEW,
  year: new Date().getFullYear(),
  v: Date.now().toString(36),
};
