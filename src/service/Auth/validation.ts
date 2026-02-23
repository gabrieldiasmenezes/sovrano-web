import { NewUser} from "@/types/apiType";


type ValidationProps={
    user:NewUser;
    setError:(error:ErrorLanguage | null)=>void;
}

export const validation=({user,setError}:ValidationProps)=>{
        // 1. Verificar campos vazios
        if (!user.name || !user.email || !user.password) {
            setError({
                "PT-BR": "Preencha todos os campos.",
                "EN": "Fill in all fields."
            });
            return;
        }

        // 2. Validar telefone (Brasil)
        const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
        if (!phoneRegex.test(user.phone)) {
            setError({
                "PT-BR": "Telefone inválido.",
                "EN": "Invalid phone number."
            });
            return;
        }

        // 3. Validar formato do email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(user.email)) {
            setError({
                "PT-BR": "Email inválido.",
                "EN": "Invalid email."
            });
            return;
        }

}