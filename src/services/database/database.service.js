// database.service.js
import Client  from "./prisma.client.js";

class DatabaseService {
  constructor(client = Client) {
    this.client = client;
  }

  // ---------------------------------------------
  // GET MANY — same style you asked for
  // ---------------------------------------------
  getRecords = async ({
    objectType,
    select = {},
    where = {},
    orderBy = { id: "asc" },
    limit = 100,
    skip = 0,
  }) => {
    const model = this.client[objectType];
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.findMany({
      where,
      orderBy,
      take: limit,
      skip,
      ...(Object.keys(select).length && { select }),
    });
  };


  // ---------------------------------------------
  // GET ONE
  // ---------------------------------------------
  getRecordById = async ({ objectType, id, select = {} }) => {
    const model = this.client[objectType];
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.findUnique({
      where: { id: Number(id) },
      ...(Object.keys(select).length && { select }),
    });
  };

  // ---------------------------------------------
  // CREATE
  // ---------------------------------------------
  createRecord = async ({ objectType, data }) => {
    const model = this.client[objectType];
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.create({ data });
  };

  // ---------------------------------------------
  // UPDATE
  // ---------------------------------------------
  updateRecord = async ({ objectType, id, data }) => {
    const model = this.client[objectType];
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.update({
      where: { id: Number(id) },
      data,
    });
  };

  // ---------------------------------------------
  // DELETE
  // ---------------------------------------------
  deleteRecord = async ({ objectType, id }) => {
    const model = this.client[objectType];
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.delete({
      where: { id },
    });
  };
}

export default new DatabaseService();