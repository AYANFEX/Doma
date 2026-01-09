export default {
  async fetch(request, env, ctx) {
    const cronURL = 'https://naijaesports.site/whatsapp_cron.php?key=900202nesports';

    try {
      const res = await fetch(cronURL, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (CronFetcher/1.0)'
        }
      });

      const text = await res.text();

      return new Response(text, {
        status: 200,
        headers: { 'Content-Type': 'text/plain' }
      });
    } catch (err) {
      return new Response('Failed: ' + err.message, { status: 500 });
    }
  }
}
