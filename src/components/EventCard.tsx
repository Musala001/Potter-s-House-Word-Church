import "./EventCard.css";

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
}

export default function EventCard({ title, date, time, location }: EventCardProps) {
  return (
    <div className="event-card">
      <h3>{title}</h3>
      <p>{date} | {time}</p>
      <p>{location}</p>
    </div>
  );
}
