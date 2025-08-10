interface AudioPlayer {
    audioVolumen: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    artist: string;
    album: string;
}

const audioPlayer: AudioPlayer = {
    audioVolumen: 50,
    songDuration: 36,
    song: 'Messi Goals',
    details: {
        artist: 'Lionel Messi',
        album: 'Goals 2022'
    }
};

// const { song, songDuration } = audioPlayer;
// const { artist, album } = audioPlayer.details;

// console.log('Song: ', song);
// console.log('Song duration: ', songDuration);
// console.log('Artist: ', artist);
// console.log('Album: ', album);

const [, , trunks = 'not found']: string[] = ['Goku', 'Vegeta', 'Trunks'];


console.log('Personaje 3:',trunks);

export {};