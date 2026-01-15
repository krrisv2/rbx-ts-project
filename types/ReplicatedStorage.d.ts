interface ReplicatedStorage extends Instance {
	Modules: Folder & {
		Skeleton: ModuleScript & {
			Chunks: ModuleScript;
			Conduit: ModuleScript & {
				Flags: ModuleScript;
				Config: ModuleScript;
				Instances: Folder;
				Compression: Folder & {
					Base64: ModuleScript;
					Packer: ModuleScript;
				};
			};
		};
	};
	TS: Folder & {
		module: ModuleScript;
		skeleton: ModuleScript & {
			chunks: ModuleScript;
		};
	};
	rbxts_include: Folder & {
		RuntimeLib: ModuleScript;
		Promise: ModuleScript;
		node_modules: Folder & {
			["@rbxts"]: Folder & {
				types: Folder & {
					include: Folder & {
						generated: Folder;
					};
				};
				["compiler-types"]: Folder & {
					types: Folder;
				};
				services: ModuleScript;
			};
		};
	};
}
