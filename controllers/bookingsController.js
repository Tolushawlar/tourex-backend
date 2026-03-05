import { supabase } from '../config/supabase.js';

export const createBooking = async (req, res) => {
  try {
    const { flightOffer, passengers, totalAmount, currency } = req.body;
    const userId = req.user.userId;

    if (!flightOffer || !passengers || !totalAmount) {
      return res.status(400).json({ error: 'Missing required booking information' });
    }

    const { data: booking, error } = await supabase
      .from('bookings')
      .insert([
        {
          user_id: userId,
          flight_data: flightOffer,
          passengers: passengers,
          total_amount: totalAmount,
          currency: currency || 'USD',
          status: 'confirmed',
        },
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      message: 'Booking created successfully',
      booking: {
        id: booking.id,
        bookingReference: booking.booking_reference,
        status: booking.status,
        totalAmount: booking.total_amount,
        currency: booking.currency,
        createdAt: booking.created_at,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { data: bookings, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
      bookings: bookings.map((booking) => ({
        id: booking.id,
        bookingReference: booking.booking_reference,
        flightData: booking.flight_data,
        passengers: booking.passengers,
        totalAmount: booking.total_amount,
        currency: booking.currency,
        status: booking.status,
        createdAt: booking.created_at,
      })),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const { data: booking, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({
      booking: {
        id: booking.id,
        bookingReference: booking.booking_reference,
        flightData: booking.flight_data,
        passengers: booking.passengers,
        totalAmount: booking.total_amount,
        currency: booking.currency,
        status: booking.status,
        createdAt: booking.created_at,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const { data: booking, error } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error || !booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({
      message: 'Booking cancelled successfully',
      booking: {
        id: booking.id,
        status: booking.status,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
