// En temps normal j'aurais fait ces fonctions en backend pour stocker l'adresse en BDD et alleger le front


export function extractVideoId(url: string): string | null {
    try {
        //on transform la string en vrai url
      const parsedUrl = new URL(url);
  
      // on verifie si c'est le format court
      if (parsedUrl.hostname === 'youtu.be') {
        return parsedUrl.pathname.split('/')[1];
      }
  
      // ou le long et on recupere l'id apres le v= 
      if (
        parsedUrl.hostname.includes('youtube.com') &&
        parsedUrl.searchParams.has('v')
      ) {
        return parsedUrl.searchParams.get('v');
      }
  
      return null;
    } catch (err) {
        console.log(err)
      return null;
    }
  }
  

  //Ici on transforme le lien video youtube en lien image grace a leurs api
  export function youtubeLinkToThumbnail(url: string): string | null {
    const videoId = extractVideoId(url);
    return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
  }
  