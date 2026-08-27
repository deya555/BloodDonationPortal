
const Donor = require('../Models/Donor');
class DonorController {
    add=async (req, res) => {
         const newDonor = await Donor.create(req.body);
        res.json({"status":true,message:'Success'});
    }
}
module.exports = DonorController;