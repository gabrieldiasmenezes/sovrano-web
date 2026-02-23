import { userPage } from "@/data/userPage";
import styles from "@/styles/textFont.module.css";


export default function WaitList({language}:LanguageProps){

    return(
        <div className="space-y-8">
            <h2 className={`${styles.PlayfairDisplay} text-primary text-2xl mb-6 font-light`}>
                {userPage[language].waitlist}
            </h2>
            <p className={`${styles.MontserratLight} text-primary/70 text-sm`}>
                {userPage[language].textWaitlist}
            </p>

            <div className="grid gap-6 mt-8">
                <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-lg p-8 text-center">
                <p className={`${styles.MontserratLight} text-primary/50 text-sm`}>
                    {userPage[language].notFoundWaitlist}
                </p>
                </div>
            </div>
        </div>
    )
}