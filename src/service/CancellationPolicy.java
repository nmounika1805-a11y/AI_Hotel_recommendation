package service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class CancellationPolicy {
    private final int freeCancellationDays;
    private final double lateCancellationRate;

    public CancellationPolicy(int freeCancellationDays, double lateCancellationRate) {
        if (freeCancellationDays < 0 || lateCancellationRate < 0 || lateCancellationRate > 1) {
            throw new IllegalArgumentException("Cancellation policy settings are invalid.");
        }
        this.freeCancellationDays = freeCancellationDays;
        this.lateCancellationRate = lateCancellationRate;
    }

    public int getFreeCancellationDays() {
        return freeCancellationDays;
    }

    public double calculateCharge(LocalDate checkIn, double totalAmount, LocalDate today) {
        long daysBeforeArrival = ChronoUnit.DAYS.between(today, checkIn);
        return daysBeforeArrival >= freeCancellationDays
                ? 0 : Math.round(totalAmount * lateCancellationRate * 100.0) / 100.0;
    }

    public String getDescription() {
        return "Cancel at least " + freeCancellationDays
                + " days before check-in for no demo cancellation charge. Later cancellations "
                + "incur " + Math.round(lateCancellationRate * 100)
                + "% of the estimated total. This demo policy does not create a real refund or charge.";
    }
}
