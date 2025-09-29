# docker/kali/Dockerfile
FROM kalilinux/kali-rolling

# non-interactive build
ENV DEBIAN_FRONTEND=noninteractive

# core packages + openssh
RUN apt-get update && \
    apt-get -y dist-upgrade && \
    apt-get install -y --no-install-recommends \
      ca-certificates sudo vim curl wget git \
      openssh-server net-tools iproute2 kali-linux-headless && \
    rm -rf /var/lib/apt/lists/*

# create a non-root user (no password set / locked)
RUN useradd -m -s /bin/bash kali && \
    passwd -l kali && \
    usermod -aG sudo kali && \
    echo "kali ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/kali && \
    chmod 0440 /etc/sudoers.d/kali

# prepare SSH server and disable password auth (use public key auth only)
RUN mkdir -p /var/run/sshd /home/kali/.ssh && \
    chown -R kali:kali /home/kali && \
    chmod 700 /home/kali/.ssh && \
    sed -i 's/#PasswordAuthentication yes/PasswordAuthentication no/' /etc/ssh/sshd_config && \
    sed -i 's/#PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config && \
    sed -i 's/UsePAM yes/UsePAM no/' /etc/ssh/sshd_config

EXPOSE 22

# run sshd in foreground (run as root so sshd can bind to port 22)
USER root
CMD ["/usr/sbin/sshd","-D","-e"]
