import { reservationText } from "@/data/reservationCard";
import { userPage } from "@/data/userPage";
import styles from "@/styles/textFont.module.css";

type ReservationStatus = "Pending" | "Confirmed" | "Canceled";

interface Reservation {
  id: number;
  date: string;
  time: string;
  guests: number;
  status: ReservationStatus;
}

export default function Reservations({ language }: LanguageProps) {
  const reservations: Reservation[] = [
    {
      id: 1,
      date: "2024-07-15",
      time: "19:00",
      guests: 4,
      status: "Pending",
    },
    {
      id: 2,
      date: "2024-07-20",
      time: "21:00",
      guests: 2,
      status: "Confirmed",
    },
  ];


  // ❌ Não exibe reservas canceladas
  const visibleReservations = reservations.filter(
    (reservation) => reservation.status !== "Canceled"
  );

  // 🎨 Estilos dos status
  const statusStyles: Record<ReservationStatus, string> = {
    Pending:
      "bg-amber-400/15 text-amber-400 border border-amber-400/30",
    Confirmed:
      "bg-emerald-400/15 text-emerald-400 border border-emerald-400/30",
    Canceled: "",
  };

  // 🔧 Handlers (placeholder)
  const handleConfirm = (id: number) => {
    console.log("Confirmar reserva", id);
  };

  const handleEdit = (id: number) => {
    console.log("Editar reserva", id);
  };

  const handleCancel = (id: number) => {
    console.log("Cancelar reserva", id);
  };

  return (
    <div className="space-y-8">
      <h2
        className={`${styles.PlayfairDisplay} text-primary text-2xl font-light`}
      >
        {userPage[language].reservations}
      </h2>

      <div className="grid gap-6">
        <div
          className="
            relative rounded-2xl p-8
            bg-gradient-to-br from-white/10 to-white/5
            backdrop-blur-md border border-white/10
            shadow-xl hover:shadow-2xl transition-all
          "
        >
          {visibleReservations.length > 0 ? (
            <table className="w-full border-separate border-spacing-y-4">
            <tbody>
                {visibleReservations.map((reservation) => (
                <tr
                    key={reservation.id}
                    className="
                    bg-white/5 rounded-xl
                    hover:bg-white/10 transition
                    "
                >
                    {/* DATE */}
                    <td className="px-4 py-4">
                    <p className="text-[10px] uppercase tracking-wider text-primary/50 mb-1">
                        Date
                    </p>
                    <p className={`${styles.MontserratLight} text-primary`}>
                        {reservation.date}
                    </p>
                    </td>

                    {/* TIME */}
                    <td className="px-4">
                    <p className="text-[10px] uppercase tracking-wider text-primary/50 mb-1">
                        Time
                    </p>
                    <p className={`${styles.MontserratLight} text-primary`}>
                        {reservation.time}
                    </p>
                    </td>

                    {/* GUESTS */}
                    <td className="px-4">
                    <p className="text-[10px] uppercase tracking-wider text-primary/50 mb-1">
                        Guests
                    </p>
                    <p className={`${styles.MontserratLight} text-primary`}>
                        {reservation.guests}
                    </p>
                    </td>

                    {/* STATUS */}
                    <td className="px-4">
                    <p className="text-[10px] uppercase tracking-wider text-primary/50 mb-1">
                        Status
                    </p>
                    <span
                        className={`
                        inline-flex px-4 py-1 rounded-full text-xs font-medium
                        ${statusStyles[reservation.status]}
                        `}
                    >
                        {reservation.status}
                    </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-4">
                    <p className="text-[10px] uppercase tracking-wider text-primary/50 mb-2 text-right">
                        Actions
                    </p>
                    <div className="flex justify-end gap-3">
                        {reservation.status === "Pending" && (
                        <button
                            onClick={() => handleConfirm(reservation.id)}
                            className="
                            px-4 py-1.5 rounded-full text-xs
                            bg-emerald-500/15 text-emerald-400
                            hover:bg-emerald-500/25 transition
                            "
                        >
                            Confirm
                        </button>
                        )}

                        {reservation.status === "Confirmed" && (
                        <button
                            onClick={() => handleEdit(reservation.id)}
                            className="
                            px-4 py-1.5 rounded-full text-xs
                            bg-blue-500/15 text-blue-400
                            hover:bg-blue-500/25 transition
                            "
                        >
                            Edit
                        </button>
                        )}

                        <button
                        onClick={() => handleCancel(reservation.id)}
                        className="
                            px-4 py-1.5 rounded-full text-xs
                            bg-red-500/10 text-red-400
                            hover:bg-red-500/20 transition
                        "
                        >
                        Cancel
                        </button>
                    </div>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>

          ) : (
            <p
              className={`${styles.MontserratLight} text-primary/50 text-sm text-center`}
            >
              {userPage[language].notFoundReservation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
