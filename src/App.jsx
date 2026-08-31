import { useState } from "react";
import "./App.css";

const movies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    genre: "Action / Sci-Fi",
    duration: "3h 1m",
    rating: "8.4",
    price: 200,
    emoji: "🦸",
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "Sci-Fi / Adventure",
    duration: "2h 49m",
    rating: "8.7",
    price: 180,
    emoji: "🚀",
  },
  {
    id: 3,
    title: "The Lion King",
    genre: "Animation / Adventure",
    duration: "1h 58m",
    rating: "8.5",
    price: 150,
    emoji: "🦁",
  },
];

const showTimes = ["10:00 AM", "1:30 PM", "5:00 PM", "9:00 PM"];

function App() {
  const [customerName, setCustomerName] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingComplete, setBookingComplete] = useState(false);

  const seats = Array.from({ length: 40 }, (_, index) => index + 1);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter((selectedSeat) => selectedSeat !== seat)
      );
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const selectMovie = (movie) => {
    setSelectedMovie(movie);
    setSelectedTime("");
    setSelectedSeats([]);
    setBookingComplete(false);
  };

  const confirmBooking = () => {
    if (customerName.trim() === "") {
      alert("Please enter customer name.");
      return;
    }

    if (!selectedMovie) {
      alert("Please select a movie.");
      return;
    }

    if (!selectedTime) {
      alert("Please select a show time.");
      return;
    }

    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    setBookingComplete(true);
  };

  const resetBooking = () => {
    setCustomerName("");
    setSelectedMovie(null);
    setSelectedTime("");
    setSelectedSeats([]);
    setBookingComplete(false);
  };

  const totalAmount = selectedMovie
    ? selectedSeats.length * selectedMovie.price
    : 0;

  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">🎬 CineBook</div>
        <div className="nav-text">Movie Ticket Booking System</div>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1>Book Your Movie Tickets</h1>
        <p>Select your favourite movie, show time and seats.</p>
      </section>

      {!bookingComplete ? (
        <main className="container">
          {/* Customer Details */}
          <section className="customer-section">
            <h2>Customer Details</h2>

            <label htmlFor="customerName">Customer Name</label>

            <input
              id="customerName"
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </section>

          {/* Movies */}
          <h2>Now Showing</h2>

          <div className="movie-grid">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className={`movie-card ${
                  selectedMovie?.id === movie.id ? "selected-movie" : ""
                }`}
              >
                <div className="movie-poster">{movie.emoji}</div>

                <div className="movie-info">
                  <h3>{movie.title}</h3>

                  <p>{movie.genre}</p>

                  <div className="movie-details">
                    <span>⭐ {movie.rating}</span>
                    <span>⏱ {movie.duration}</span>
                  </div>

                  <p className="price">₹{movie.price} / Ticket</p>

                  <button onClick={() => selectMovie(movie)}>
                    {selectedMovie?.id === movie.id
                      ? "Selected"
                      : "Book Now"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Booking Section */}
          {selectedMovie && (
            <section className="booking-section">
              <h2>{selectedMovie.title}</h2>

              {/* Show Time */}
              <div className="showtime-section">
                <h3>Select Show Time</h3>

                <div className="showtimes">
                  {showTimes.map((time) => (
                    <button
                      key={time}
                      className={
                        selectedTime === time ? "time-selected" : ""
                      }
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seat Selection */}
              <div className="seat-section">
                <h3>Select Seats</h3>

                <div className="screen">SCREEN</div>

                <div className="seats">
                  {seats.map((seat) => (
                    <button
                      key={seat}
                      className={`seat ${
                        selectedSeats.includes(seat)
                          ? "seat-selected"
                          : ""
                      }`}
                      onClick={() => toggleSeat(seat)}
                    >
                      {seat}
                    </button>
                  ))}
                </div>

                <div className="seat-legend">
                  <span>⬜ Available</span>
                  <span>🟩 Selected</span>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="summary">
                <h2>Booking Summary</h2>

                <div className="summary-row">
                  <span>Customer Name</span>
                  <strong>
                    {customerName.trim() || "Not entered"}
                  </strong>
                </div>

                <div className="summary-row">
                  <span>Movie</span>
                  <strong>{selectedMovie.title}</strong>
                </div>

                <div className="summary-row">
                  <span>Show Time</span>
                  <strong>
                    {selectedTime || "Not selected"}
                  </strong>
                </div>

                <div className="summary-row">
                  <span>Selected Seats</span>
                  <strong>
                    {selectedSeats.length > 0
                      ? selectedSeats.join(", ")
                      : "Not selected"}
                  </strong>
                </div>

                <div className="summary-row">
                  <span>Total Number of Seats</span>
                  <strong>{selectedSeats.length}</strong>
                </div>

                <div className="summary-row">
                  <span>Price Per Ticket</span>
                  <strong>₹{selectedMovie.price}</strong>
                </div>

                <div className="total-row">
                  <span>Total Amount</span>
                  <strong>₹{totalAmount}</strong>
                </div>

                <button
                  className="confirm-btn"
                  onClick={confirmBooking}
                >
                  Confirm Booking
                </button>
              </div>
            </section>
          )}
        </main>
      ) : (
        /* Booking Confirmation */
        <div className="success-container">
          <div className="success-card">
            <div className="success-icon">✓</div>

            <h1>Booking Confirmed!</h1>

            <p className="success-message">
              Your movie tickets have been booked successfully.
            </p>

            <div className="ticket">
              <h2>🎟 Movie Ticket</h2>

              <div className="ticket-row">
                <span>Customer Name</span>
                <strong>{customerName}</strong>
              </div>

              <div className="ticket-row">
                <span>Movie</span>
                <strong>{selectedMovie.title}</strong>
              </div>

              <div className="ticket-row">
                <span>Show Time</span>
                <strong>{selectedTime}</strong>
              </div>

              <div className="ticket-row">
                <span>Selected Seats</span>
                <strong>{selectedSeats.join(", ")}</strong>
              </div>

              <div className="ticket-row">
                <span>Total Number of Seats</span>
                <strong>{selectedSeats.length}</strong>
              </div>

              <div className="ticket-row">
                <span>Price Per Ticket</span>
                <strong>₹{selectedMovie.price}</strong>
              </div>

              <div className="ticket-total">
                <span>Total Amount</span>
                <strong>₹{totalAmount}</strong>
              </div>
            </div>

            <button
              className="another-btn"
              onClick={resetBooking}
            >
              Book Another Movie
            </button>
          </div>
        </div>
      )}

      <footer>
        <p>© 2026 CineBook | Movie Ticket Booking System</p>
      </footer>
    </div>
  );
}

export default App;