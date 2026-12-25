export default function Calendar() {
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  return (
    <>
      <h1>Calendar</h1>
      {calendarId ? (
        <iframe
          title="JSA Run Club calendar"
          src={`https://calendar.google.com/calendar/embed?mode=AGENDA&src=${encodeURIComponent(calendarId)}`}
          style={{ width: "100%", height: "70vh", border: "2px solid var(--fg)", borderRadius: 12 }}
        />
      ) : (
        <p className="panel">Set <code>GOOGLE_CALENDAR_ID</code> in <code>.env.local</code> to the shared club calendar's ID to show it here.</p>
      )}
    </>
  );
}
