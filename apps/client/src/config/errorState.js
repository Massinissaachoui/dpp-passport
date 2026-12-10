



export const ERROR_STATES = {
    403: {
    
        title: "Vous n'avez pas accès à ce passeport",
        message: "Votre rôle actuel ne permet pas de consulter ce passeport. Vous pouvez demander une habilitation.",
        action: 'requestRole',
    },

    404: {
     
        title: "Ce passeport n'existe pas",
        message: "Vérifiez l'identifiant, ou revenez à la liste des passeports.",
        action: 'list',
    },

    default: {
        
        title: 'Impossible de charger le passeport',
        message: 'Une erreur est survenue. Réessayez dans un instant.',
        action: 'retry',
    },
}

export const REQUEST_ROLE_ERRORS = {
    400: "Certaines informations sont invalides. Vérifiez les champs et réessayez.",
    409: "Une demande est déjà en cours d'examen.",
    500: "La demande n'a pas pu être envoyée. Réessayez dans un instant.",
    default: "La demande n'a pas pu être envoyée. Réessayez dans un instant.",
}

