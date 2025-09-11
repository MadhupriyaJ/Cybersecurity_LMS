# docker/packettracer/Dockerfile 
FROM ubuntu:22.04 
 
ENV DEBIAN_FRONTEND=noninteractive 
 
# Install basics 
RUN apt-get update && apt-get install -y \ 
    wget curl vim sudo \ 
    x11vnc xvfb fluxbox \ 
    novnc websockify \ 
    libgl1-mesa-glx libglu1-mesa libxi6 libxrender1 libxtst6 \ 
    && rm -rf /var/lib/apt/lists/* 
 
# Download Packet Tracer (you need to get the .deb from Cisco NetAcad) 
# Example: put CiscoPacketTracer_821_amd64_signed.deb in ./docker/packettracer/ 
COPY CiscoPacketTracer_821_amd64_signed.deb /tmp/pt.deb 
 
# Install Packet Tracer 
RUN apt-get update && apt-get install -y /tmp/pt.deb && rm /tmp/pt.deb 
 
# Set up a non-root user 
ARG USERNAME=ptuser 
ARG PASSWORD=ptpass 
RUN useradd -m -s /bin/bash $USERNAME && echo "$USERNAME:$PASSWORD" | chpasswd && \ 
    usermod -aG sudo $USERNAME 
 
USER $USERNAME 
WORKDIR /home/$USERNAME 
 
# Expose ports: VNC 5900, noVNC 8080 
EXPOSE 5900 8080 
 
# Start Xvfb + fluxbox + x11vnc + noVNC + Packet Tracer 
CMD bash -c "\ 
    Xvfb :0 -screen 0 1280x800x16 & \ 
    fluxbox & \ 
    x11vnc -display :0 -forever -nopw -rfbport 5900 & \ 
    websockify --web=/usr/share/novnc 8080 localhost:5900 & \ 
    /opt/pt/bin/PacketTracer -home=/home/$USERNAME"