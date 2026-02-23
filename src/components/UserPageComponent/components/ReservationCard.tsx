import { reservationText } from "@/data/reservationCard";
import styles from "@/styles/textFont.module.css";
import { Reservation, ReservationStatus } from "@/types/apiType";


type ReservationCardProps={
    reservations:Reservation[];
}& LanguageProps
export default function ReservationCard({reservations,language}:ReservationCardProps){
    const text=reservationText[language];
    const reservationComponents=[
        {
            title:text.date,
            component:(reservation:Reservation)=><span>{reservation.date}</span>
        }
    ]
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
    return(
        <table className="w-full border-separate border-spacing-y-4">
            <tbody>
                {reservations.map((reservation) => (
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
    )
}