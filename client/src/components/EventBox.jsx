function EventBox({ image, venue, date, timing, fee }) {
  return (
    <div className="event-box">
      <div className="aspect-square overflow-hidden rounded-md">
        <img className="w-full h-full object-cover" src={image} alt="event" />
      </div>
      <div className="flex-col space-y-2">      
      <p className="font-bold text-lg md:text-xl lg:text-2xl pt-4"> Venue: {venue} </p>
      <p className="font-bold text-lg md:text-xl lg:text-2xl">Date: {date}</p>
      <p className="font-bold text-lg md:text-xl lg:text-2xl">Timing: {timing}</p>
      <p className="font-bold text-lg md:text-xl lg:text-2xl">Fee: {fee}</p>
      </div>

    </div>
  );
}

export default EventBox;
