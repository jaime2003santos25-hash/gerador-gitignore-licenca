// Dados: templates de .gitignore por tecnologia e textos de licença.
const TEMPLATES = {
  "Java": ["*.class","*.jar","*.war","*.ear","target/","build/",".gradle/","*.log"],
  "Node": ["node_modules/","npm-debug.log*","yarn-error.log*",".env","dist/","coverage/"],
  "React": ["node_modules/","build/",".env.local",".env.development.local",".env.production.local","coverage/"],
  "Next.js": ["node_modules/",".next/","out/",".env*.local","next-env.d.ts","*.tsbuildinfo"],
  "Python": ["__pycache__/","*.py[cod]",".venv/","venv/",".env","*.egg-info/","dist/","build/"],
  "TypeScript": ["node_modules/","dist/","*.tsbuildinfo","coverage/"],
  "Windows": ["Thumbs.db","Desktop.ini","$RECYCLE.BIN/","*.lnk"],
  "macOS": [".DS_Store","._*",".Spotlight-V100",".Trashes"],
  "Linux": ["*~",".directory",".Trash-*",".nfs*"],
  "VS Code": [".vscode/*","!.vscode/extensions.json","*.code-workspace"],
  "IntelliJ IDEA": [".idea/","*.iml","out/"],
  "C# / .NET": ["bin/","obj/","*.user","*.suo",".vs/","packages/"],
  "PHP": ["vendor/",".env","composer.lock","*.log"],
  "Go": ["*.exe","*.dll","*.so","*.dylib","*.test","*.out","vendor/"],
  "Rust": ["target/","Cargo.lock","**/*.rs.bk"],
  "Flutter / Dart": [".dart_tool/",".packages","build/",".flutter-plugins",".flutter-plugins-dependencies"],
  "Vue": ["node_modules/","dist/",".env.local","coverage/"],
  "Angular": ["node_modules/","dist/",".angular/","coverage/"],
  "Ruby": ["*.gem",".bundle/","vendor/bundle/","log/","tmp/"],
  "Swift": [".build/","DerivedData/","*.xcuserstate","xcuserdata/"],
  "Kotlin": ["*.class","build/",".gradle/","*.log"],
  "C / C++": ["*.o","*.obj","*.exe","*.dll","*.so","build/"],
  "Docker": [".env","docker-compose.override.yml"],
  "Android": ["*.apk","*.aab",".gradle/","local.properties","build/"]
};
const LICENSES = {
  mit: (year,name)=>`MIT License\n\nCopyright (c) ${year} ${name}\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n`,
  apache: (year,name)=>`Apache License\nVersion 2.0, January 2004\nhttp://www.apache.org/licenses/\n\nCopyright ${year} ${name}\n\nLicensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at\n\n    http://www.apache.org/licenses/LICENSE-2.0\n\nUnless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.\n`,
  gpl: (year,name)=>`GNU GENERAL PUBLIC LICENSE\nVersion 3, 29 June 2007\n\nCopyright (C) ${year} ${name}\n\nThis program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.\n\nThis program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.\n\nYou should have received a copy of the GNU General Public License along with this program. If not, see <https://www.gnu.org/licenses/>.\n`,
  bsd: (year,name)=>`BSD 3-Clause License\n\nCopyright (c) ${year}, ${name}\nAll rights reserved.\n\nRedistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:\n\n1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.\n2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.\n3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.\n\nTHIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.\n`,
  unlicense: ()=>`This is free and unencumbered software released into the public domain.\n\nAnyone is free to copy, modify, publish, use, compile, sell, or distribute this software, either in source code form or as a compiled binary, for any purpose, commercial or non-commercial, and by any means.\n\nFor more information, please refer to <https://unlicense.org>\n`
};
