const getStorebook = () => {
    const storedBookSTR = localStorage.getItem("readList");
    if (storedBookSTR) {
        const storedbookdata = JSON.parse(storedBookSTR);
        return storedbookdata;
    }
    else {
        return [];
    }
}
const addStoreDB = (id) => {
    const storedbookdata = getStorebook();
    if (storedbookdata.includes(id)) {
        alert('bhai ei id alread exitst')

    }
    else {
        storedbookdata.push(id);
        localStorage.setItem('readList', JSON.stringify(storedbookdata));
        console.log(storedbookdata);

    }
}
export { addStoreDB };