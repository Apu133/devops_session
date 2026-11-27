#!/bin/bash
set -e

# First I will create a nodejs project
projectName=$(cat projectName.txt)

chmod -R 1750 $projectName

# Then I will check the files that I need to move inside the project directory
# present value 1 means file is there but 0 means file is missing
present=1
for i in $(cat ./fileName.txt); do
	if [ -f $i ]; then
		echo "File $i is present."
	else
		echo "File $i is missing."
		present=0
		break
	fi

	# checking the extra file i.e. server.js
	if [ -f "./server.js" ]; then
		echo "server.js is present."
	else
		echo "server.js is missing."
		present=0
	fi
done

if [ $present -eq 0 ]; then
	echo "Please read the README file and make sure the files are present mentioned in the README file in the mentioned location or directory."
	exit 1
else
	echo " Files are present."
fi


mkdir -v $projectName
cd $projectName

npm init -y
npm install express
mkdir -p public/images

# Moving the files in project
for i in $(cat ../fileName.txt); do
	mv -v ../$i ./public/
done

mv -v ../server.js .

# Creating a env file inside the project
touch .env
echo "PORT=$(cat ../port.txt)" >> .env

# Creating .gitignore file and adding .env in the list
touch .gitignore
echo ".env" >> .gitignore

# Creating a server starting script
cat > startServer.sh << 'EOF'
#!/bin/bash
set -e

# Starting the server
node server.js
PORT=$(cat ../port.txt)
echo "Server is running on "http://127.0.0.1:${PORT}"

EOF

# Giving execution permission to that script
chmod 750 startServer.sh
