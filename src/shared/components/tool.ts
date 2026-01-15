import ToolController from "shared/abstract/tool";

const collection = new Map<string, Tool>();

const Tool: ToolController = {
	create: (name: string, parent: Instance) => {
		if (collection.get(name)) {
			return collection.get(name);
		}

		print("Creating tool: ", name);
		const tool = new Instance("Tool");
		tool.Name = name;
		tool.Parent = parent;
		return tool;
	},

	destroy: (name: string) => {
		const tool = collection.get(name);
		if (tool !== undefined) {
			tool.Destroy();
			collection.delete(name);
		}
	},

	destroyAll: () => {
		collection.forEach((tool, name) => {
			tool.Destroy();
			collection.delete(name);
		});
	},

	Start: () => {},
	Initiate: () => {},
};

export = Tool;
