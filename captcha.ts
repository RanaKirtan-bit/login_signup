import jimp from 'jimp';

 const generateCaptchaImage = async () => {
    try {
        const image = new jimp (200, 50, "0xffffffff") ;
        const font = await jimp.loadFont(jimp.FONT_SANS_32_BLACK);
        const text = Math.random().toString(36).substring(2, 9);
        image.print(font, 10, 10, text);
        image.write('captcha.png');
        return { image: 'captcha.png', text}
    } catch (error) {
        
    }
}