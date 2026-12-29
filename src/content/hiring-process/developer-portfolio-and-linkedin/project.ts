// The small project of this lesson, and the commands that build it before a terminal example runs.

const newRepo = `export DOTNET_NOLOGO=1 DOTNET_CLI_TELEMETRY_OPTOUT=1
git init -q --initial-branch=main
git config user.name nergiz
git config user.email nergiz@example.com
`
// The first run on a new computer prints notes about the SDK itself. So it happens here, before the example.
const billCs = `cat > bill.cs <<'END'
#:property PublishAot=false
if (!File.Exists("menu.txt"))
{
    Console.WriteLine("menu.txt is missing");
    return;
}
int price = int.Parse(File.ReadAllText("menu.txt"));
int glasses = int.Parse(args[0]);
Console.WriteLine(glasses * price + " manat");
END
dotnet run bill.cs 1
`

// Everything is there: a stranger can clone it from ../shared.git and run it.
export const complete = `${newRepo}${billCs}echo 2 > menu.txt
git add . && git commit -q -m "add the bill"
git clone -q --bare . ../shared.git
cd ..`

// The author never committed menu.txt, so it only works on that one computer.
export const forgotten = `${newRepo}${billCs}git add bill.cs && git commit -q -m "add the bill"
echo 2 > menu.txt
git clone -q --bare . ../shared.git
cd ..`

const commit = (message: string) => `echo "${message}" >> notes.txt && git add . && git commit -q -m "${message}"\n`

export const oneCommit = `${newRepo}${commit('final')}`
export const nameless = `${newRepo}${commit('start')}${commit('asdf')}${commit('fix')}${commit('fix 2')}${commit('fix fix')}`
export const clearSteps = `${newRepo}${commit('add the menu page')}${commit('save orders in the database')}${commit('test the bill for 0 glasses')}${commit('fix the bill for 0 glasses')}${commit('explain how to run it')}`

// A key that was committed and deleted again. The key is invented.
export const deletedKey = `${newRepo}echo "API_KEY=tea-7431-invented" > settings.txt
git add . && git commit -q -m "add settings"
git rm -q settings.txt
echo "API_KEY=write your own key here" > settings.example.txt
git add . && git commit -q -m "remove the key"`
