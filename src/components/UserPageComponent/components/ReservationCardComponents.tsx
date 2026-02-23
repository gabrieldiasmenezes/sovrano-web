import styles from "@/styles/textFont.module.css";
import { ReservationStatus } from "@/types/apiType";

type ThComponentProps = {
    title: string;
    component: React.ReactNode;
}
export function ThComponent({title, component}: ThComponentProps){
    return(
        <td className="px-4 py-4">
            <p className="text-[10px] uppercase tracking-wider text-primary/50 mb-1">
                {title}
            </p>
            <p className={`${styles.MontserratLight} text-primary`}>
                {component}
            </p>
        </td>
    )
}


type ButtonActionsProps={
    action: (id: number) => void;
    reservationId: number;
    title:string;
    status:ReservationStatus
}
export function ButtonActions({action, reservationId, title, status}:ButtonActionsProps){
    let color= status==="Pending"?"green": status==="Canceled"?"red":"blue";
    return(
        <button
        onClick={() => action(reservationId)}
        className={`
            px-4 py-1.5 rounded-full text-xs
            bg-${color}-500/10 text-${color}-400
            hover:bg-${color}-500/20 transition
        `}
        >
            {title}
        </button>
    )
}