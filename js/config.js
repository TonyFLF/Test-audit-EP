/* Audit EP — adresse du script Google Apps Script (= la « base de données », votre Google Sheet).
   C'est le SEUL fichier à modifier pour pointer l'appli vers un autre Sheet (test ou officiel).
   Remplacez le texte entre les apostrophes par l'adresse de VOTRE déploiement (elle se termine par /exec).

   ⚠ Ne remplacez pas ce fichier quand vous mettez à jour l'appli : gardez celui de chaque dépôt (test / officiel),
     sinon l'appli se connecterait au mauvais Sheet.

   Adresse du script d'origine de l'appli (Sheet officiel) :
   https://script.google.com/macros/s/AKfycbww2iZN21IM53ikvY1QigN9qewDYodvd3GsgGEHGBHjq34GexDIUIneUvHhNjYucCc8/exec
*/
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxtbkhWO4YB4ADqleWs8BXtnfcrtXNXOqdExKAnzFOtEbIlpv3lUPGO0oe4uRtI5VJl/exec';
