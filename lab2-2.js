function isIPAddress(ip) {
    let regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    return regex.test(ip);
}

function findRGBA(text) {
    let regex = /rgba\(\d{1,3},\s*\d{1,3},\s*\d{1,3},\s*(0|1|0?\.\d+)\)/;
    let result = text.match(regex);
    return result ? result[0] : null;
}

function findHexColor(text) {
    let regex = /#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})\b/;
    let result = text.match(regex);
    return result ? result[0] : null;
}

function findTags(text, tag) {
    let regex = new RegExp(`<${tag}[^>]*>`, "g");
    return text.match(regex);
}

function findPosNum(text) {
    let regex = /\b\d+(\.\d+)?\b/g;
    return text.match(regex);
}

function findDates(text) {
    let regex = /\b\d{4}-\d{2}-\d{2}\b/g;
    return text.match(regex);
}

function findEmail(text) {
    let regex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
    return text.match(regex);
}