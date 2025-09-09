let express=require("express")
let prodctrl=require("../controller/productctrl.js")
let router=express.Router();

router.post("/addprod",prodctrl.saveProd);
router.get("/",prodctrl.homePage);
router.get("/newprod",prodctrl.newprod);
router.get("/viewallprod",prodctrl.getAllProd);
router.get("/delprod",prodctrl.delProd);
router.get("/updprod", prodctrl.updateProd);
router.post("/updateprod",prodctrl.prodFinalUpdate);
router.get("/searchProdByName", prodctrl.searchProdByName);
module.exports = router;