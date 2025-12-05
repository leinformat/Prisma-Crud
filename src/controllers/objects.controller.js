export default class ObjectsController {
  constructor({ DBService }) {
    this.DBService = DBService;
  }

  list = async (req, res) => {
    const data = await this.DBService.getRecords({
      objectType: req.params.objectType,
    });

    res.status(200).json({ success: true, data });
  };

  create = async (req, res) => {
    const data = await this.DBService.createRecord({
      objectType: req.params.objectType,
      data: req.body.properties,
    });

    res.status(201).json({ success: true, data });
  };

  remove = async (req, res) => {
    const data = await this.DBService.deleteRecord({
      objectType: req.params.objectType,
      id: req.params.id,
    });

    res.status(200).json({ success: true, data });
  };
}