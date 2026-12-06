export function formatDate(date) {
    if(!date) {
        return "Date unavailable"
    }
    return new Date(date).toLocaleDateString();
}

export function formatTime(time) {
    if(!time) {
        return "Time unavailable"
    }
    
    const [hours, minutes] = time.split(":");

    const date = new Date();
    date.setHours(hours, minutes);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });
}

export function getOpenHouseRemarks(allData) {
    if(!allData) {
        return null;
    }

    try {
        const parsedData = JSON.parse(allData);
        return parsedData.OpenHouseRemarks || null;
    } catch(error) {
        return null;
    }
}