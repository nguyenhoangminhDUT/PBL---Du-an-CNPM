class Subject {
  constructor({ id, code, name, description = '', topics = [], createdAt = new Date() }) {
    this.id = id;
    this.code = code;
    this.name = name;
    this.description = description;
    this.topics = topics;
    this.createdAt = createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      _id: this.id,
      code: this.code,
      name: this.name,
      description: this.description,
      topics: this.topics,
      createdAt: this.createdAt
    };
  }
}

class Topic {
  constructor({ id, subjectId, name, description = '', createdAt = new Date() }) {
    this.id = id;
    this.subjectId = subjectId;
    this.name = name;
    this.description = description;
    this.createdAt = createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      _id: this.id,
      subjectId: this.subjectId,
      name: this.name,
      description: this.description,
      createdAt: this.createdAt
    };
  }
}

module.exports = { Subject, Topic };
